import db from "../config/db.js";

const isValidDateAndTime = (date, time) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth;
};

export const getSessions = async (req, res) => {
  try {
    const userId = Number(req.user.id);
    const [rows] = await db.execute(
      `SELECT
        s.id,
        s.request_id AS requestId,
        DATE_FORMAT(s.scheduled_at, '%Y-%m-%d') AS sessionDate,
        TIME_FORMAT(s.scheduled_at, '%H:%i') AS sessionTime,
        s.duration_minutes AS durationMinutes,
        s.meeting_link AS meetingLink,
        s.status,
        sd.title,
        sd.platform,
        sd.agenda,
        sr.sender_id AS senderId,
        sr.receiver_id AS receiverId,
        my_review.id AS myReviewId,
        sender.name AS senderName,
        receiver.name AS receiverName,
        sender_profile.profile_image AS senderAvatar,
        receiver_profile.profile_image AS receiverAvatar,
        offered.skill_name AS offeredSkill,
        requested.skill_name AS requestedSkill
      FROM sessions s
      JOIN swap_requests sr ON sr.id = s.request_id
      LEFT JOIN reviews my_review
        ON my_review.session_id = s.id AND my_review.reviewer_id = ?
      JOIN users sender ON sender.id = sr.sender_id
      JOIN users receiver ON receiver.id = sr.receiver_id
      LEFT JOIN session_details sd ON sd.session_id = s.id
      LEFT JOIN student_profiles sender_profile ON sender_profile.user_id = sender.id
      LEFT JOIN student_profiles receiver_profile ON receiver_profile.user_id = receiver.id
      LEFT JOIN skills offered ON offered.id = sr.offered_skill_id
      LEFT JOIN skills requested ON requested.id = sr.requested_skill_id
      WHERE sr.sender_id = ? OR sr.receiver_id = ?
      ORDER BY s.scheduled_at DESC, s.id DESC`,
      [userId, userId, userId]
    );

    const sessions = rows.map(row => {
      const isSender = Number(row.senderId) === userId;
      return {
        id: Number(row.id),
        requestId: Number(row.requestId),
        partnerId: isSender ? Number(row.receiverId) : Number(row.senderId),
        partnerName: isSender ? row.receiverName : row.senderName,
        partnerAvatar: (isSender ? row.receiverAvatar : row.senderAvatar) || "",
        title: row.title || `${row.offeredSkill || "Skill"} & ${row.requestedSkill || "Skill"} Exchange`,
        teachingSkill: isSender ? row.offeredSkill : row.requestedSkill,
        learningSkill: isSender ? row.requestedSkill : row.offeredSkill,
        reviewSkill: isSender ? row.requestedSkill : row.offeredSkill,
        date: row.sessionDate,
        time: row.sessionTime,
        durationMinutes: Number(row.durationMinutes) || 90,
        platform: "SkillCampus Live Voice",
        meetLink: "",
        agenda: row.agenda || "",
        reviewedByMe: Boolean(row.myReviewId),
        status: row.status === "scheduled" ? "upcoming" : row.status
      };
    });

    return res.json({ success: true, sessions });
  } catch (error) {
    console.error("Get sessions error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch sessions"
    });
  }
};

export const createSession = async (req, res) => {
  const requestId = Number(req.body.requestId);
  const { date, time } = req.body;
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  const platform = "SkillCampus Live Voice";
  const agenda = typeof req.body.agenda === "string" ? req.body.agenda.trim() : "";
  const userId = Number(req.user.id);

  if (
    !Number.isInteger(requestId) ||
    requestId < 1 ||
    !isValidDateAndTime(date, time) ||
    !title ||
    title.length > 255 ||
    agenda.length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: "Choose an accepted proposal and a valid session date and time"
    });
  }

  const scheduledAt = `${date} ${time}:00`;
  if (new Date(`${date}T${time}:00`).getTime() <= Date.now()) {
    return res.status(400).json({
      success: false,
      message: "Session date and time must be in the future"
    });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [requests] = await connection.execute(
      `SELECT id
       FROM swap_requests
       WHERE id = ?
         AND status = 'accepted'
         AND (sender_id = ? OR receiver_id = ?)
       FOR UPDATE`,
      [requestId, userId, userId]
    );
    if (!requests.length) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        message: "Accepted proposal not found for this account"
      });
    }

    const [existingSessions] = await connection.execute(
      `SELECT id
       FROM sessions
       WHERE request_id = ? AND scheduled_at = ? AND status <> 'cancelled'
       LIMIT 1
       FOR UPDATE`,
      [requestId, scheduledAt]
    );
    if (existingSessions.length) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: "A session already exists for this proposal at that time"
      });
    }

    const [result] = await connection.execute(
      `INSERT INTO sessions
       (request_id, scheduled_at, duration_minutes, meeting_link, status)
       VALUES (?, ?, ?, ?, 'scheduled')`,
      [requestId, scheduledAt, 90, null]
    );
    await connection.execute(
      `INSERT INTO session_details (session_id, title, platform, agenda)
       VALUES (?, ?, ?, ?)`,
      [result.insertId, title, platform, agenda || null]
    );
    await connection.commit();

    return res.status(201).json({
      success: true,
      message: "Session scheduled successfully",
      sessionId: Number(result.insertId)
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Create session error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to schedule session"
    });
  } finally {
    if (connection) connection.release();
  }
};

export const completeSession = async (req, res) => {
  const sessionId = Number(req.params.sessionId);
  const userId = Number(req.user.id);
  if (!Number.isInteger(sessionId) || sessionId < 1) {
    return res.status(400).json({ success: false, message: "Invalid session" });
  }

  try {
    const [result] = await db.execute(
      `UPDATE sessions s
       JOIN swap_requests sr ON sr.id = s.request_id
       SET s.status = 'completed'
       WHERE s.id = ?
         AND s.status = 'scheduled'
         AND (sr.sender_id = ? OR sr.receiver_id = ?)`,
      [sessionId, userId, userId]
    );
    if (!result.affectedRows) {
      const [sessions] = await db.execute(
        `SELECT s.status
         FROM sessions s
         JOIN swap_requests sr ON sr.id = s.request_id
         WHERE s.id = ?
           AND (sr.sender_id = ? OR sr.receiver_id = ?)
         LIMIT 1`,
        [sessionId, userId, userId]
      );
      if (sessions[0]?.status === "completed") {
        return res.json({ success: true, message: "Session already completed" });
      }

      return res.status(404).json({
        success: false,
        message: "Scheduled session not found for this account"
      });
    }

    return res.json({ success: true, message: "Session marked completed" });
  } catch (error) {
    console.error("Complete session error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to complete session"
    });
  }
};
