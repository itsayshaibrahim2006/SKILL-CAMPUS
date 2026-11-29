import db from "../config/db.js";

// SEND SKILL SWAP REQUEST
export const sendSwapRequest = async (req, res) => {
  try {
    const senderId = Number(req.user.id);

    const {
      receiverId,
      offeredSkillId,
      requestedSkillId,
      message,
      preferredSchedule
    } = req.body;

    const numericReceiverId = Number(receiverId);
    const numericOfferedSkillId = Number(offeredSkillId);
    const numericRequestedSkillId = Number(requestedSkillId);

    if (
      !Number.isInteger(numericReceiverId) ||
      !Number.isInteger(numericOfferedSkillId) ||
      !Number.isInteger(numericRequestedSkillId) ||
      numericReceiverId === senderId
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid student and both skills"
      });
    }

    const [receiverRows] = await db.execute(
      "SELECT id FROM users WHERE id = ?",
      [numericReceiverId]
    );

    if (receiverRows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "The selected student no longer exists"
      });
    }

    const [ownershipRows] = await db.execute(
      `SELECT
        EXISTS(
          SELECT 1 FROM student_skills
          WHERE user_id = ? AND skill_id = ? AND skill_type = 'teach'
        ) AS senderOwnsSkill,
        EXISTS(
          SELECT 1 FROM student_skills
          WHERE user_id = ? AND skill_id = ? AND skill_type = 'teach'
        ) AS receiverOwnsSkill`,
      [senderId, numericOfferedSkillId, numericReceiverId, numericRequestedSkillId]
    );

    if (!ownershipRows[0].senderOwnsSkill || !ownershipRows[0].receiverOwnsSkill) {
      return res.status(400).json({
        success: false,
        message: "Choose a skill you teach and a skill the selected student teaches"
      });
    }

    const [duplicates] = await db.execute(
      `SELECT id FROM swap_requests
       WHERE sender_id = ?
         AND receiver_id = ?
         AND offered_skill_id = ?
         AND requested_skill_id = ?
         AND status = 'pending'
       LIMIT 1`,
      [senderId, numericReceiverId, numericOfferedSkillId, numericRequestedSkillId]
    );
    if (duplicates.length) {
      return res.status(409).json({
        success: false,
        message: "You already have a pending proposal with these skills"
      });
    }

    const [result] = await db.execute(
      `INSERT INTO swap_requests
      (sender_id, receiver_id, offered_skill_id, requested_skill_id, message, preferred_schedule)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        senderId,
        numericReceiverId,
        numericOfferedSkillId,
        numericRequestedSkillId,
        typeof message === "string" && message.trim() ? message.trim() : null,
        typeof preferredSchedule === "string" && preferredSchedule.trim()
          ? preferredSchedule.trim()
          : null
      ]
    );

    res.status(201).json({
      success: true,
      message: "Swap request sent successfully",
      requestId: result.insertId
    });

  } catch (error) {
    console.error("Send swap request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send swap request"
    });
  }
};
// GET SENT AND RECEIVED SWAP REQUESTS
export const getSwapRequests = async (req, res) => {
  try {
    const userId = req.user.id;

    const [requests] = await db.execute(
      `SELECT
        sr.id,
        sr.sender_id,
        sr.receiver_id,
        sr.offered_skill_id,
        sr.requested_skill_id,
        sr.message,
        sr.preferred_schedule,
        sr.status,
        sr.created_at,
        sender.name AS sender_name,
        receiver.name AS receiver_name,
        offered.skill_name AS offered_skill,
        requested.skill_name AS requested_skill
      FROM swap_requests sr
      JOIN users sender ON sr.sender_id = sender.id
      JOIN users receiver ON sr.receiver_id = receiver.id
      LEFT JOIN skills offered ON sr.offered_skill_id = offered.id
      LEFT JOIN skills requested ON sr.requested_skill_id = requested.id
      WHERE sr.sender_id = ? OR sr.receiver_id = ?
      ORDER BY sr.created_at DESC`,
      [userId, userId]
    );

    res.json({
      success: true,
      requests
    });

  } catch (error) {
    console.error("Get swap requests error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch swap requests"
    });
  }
};
// ACCEPT OR REJECT A SWAP REQUEST
export const updateSwapRequest = async (req, res) => {
  try {
    const userId = req.user.id;
    const { requestId } = req.params;
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request status"
      });
    }

    const [result] = await db.execute(
      `UPDATE swap_requests
       SET status = ?
       WHERE id = ?
       AND receiver_id = ?
       AND status = 'pending'`,
      [status, requestId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Request not found or already responded to"
      });
    }

    res.json({
      success: true,
      message: `Swap request ${status} successfully`
    });

  } catch (error) {
    console.error("Update swap request error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update swap request"
    });
  }
};