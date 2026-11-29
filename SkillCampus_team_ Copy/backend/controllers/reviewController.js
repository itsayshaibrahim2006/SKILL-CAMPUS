import db from "../config/db.js";

export const getProfileReviews = async (req, res) => {
  try {
    const userId = Number(req.user.id);
    const [reviews] = await db.execute(
      `SELECT
        r.id,
        r.session_id AS sessionId,
        r.rating,
        r.comment,
        r.created_at AS createdAt,
        reviewer.name AS authorName,
        reviewer.college AS authorCollege,
        reviewer_profile.profile_image AS authorAvatar,
        CASE
          WHEN r.reviewer_id = sr.sender_id THEN requested.skill_name
          ELSE offered.skill_name
        END AS skill
      FROM reviews r
      JOIN sessions s ON s.id = r.session_id
      JOIN swap_requests sr ON sr.id = s.request_id
      JOIN users reviewer ON reviewer.id = r.reviewer_id
      LEFT JOIN student_profiles reviewer_profile ON reviewer_profile.user_id = reviewer.id
      LEFT JOIN skills offered ON offered.id = sr.offered_skill_id
      LEFT JOIN skills requested ON requested.id = sr.requested_skill_id
      WHERE r.reviewee_id = ?
      ORDER BY r.created_at DESC, r.id DESC`,
      [userId]
    );
    const [summaryRows] = await db.execute(
      `SELECT ROUND(AVG(rating), 2) AS rating, COUNT(*) AS totalReviews
       FROM reviews
       WHERE reviewee_id = ?`,
      [userId]
    );
    const summary = summaryRows[0];

    return res.json({
      success: true,
      reviews: reviews.map(review => ({
        ...review,
        id: Number(review.id),
        sessionId: Number(review.sessionId),
        rating: Number(review.rating),
        authorAvatar: review.authorAvatar || "",
        date: review.createdAt
          ? new Date(review.createdAt).toLocaleDateString()
          : ""
      })),
      rating: summary.rating === null ? null : Number(summary.rating),
      totalReviews: Number(summary.totalReviews)
    });
  } catch (error) {
    console.error("Get profile reviews error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch reviews"
    });
  }
};

export const submitReview = async (req, res) => {
  const sessionId = Number(req.body.sessionId);
  const rating = Number(req.body.rating);
  const comment = typeof req.body.comment === "string" ? req.body.comment.trim() : "";
  const reviewerId = Number(req.user.id);

  if (
    !Number.isInteger(sessionId) ||
    sessionId < 1 ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    !comment ||
    comment.length > 2000
  ) {
    return res.status(400).json({
      success: false,
      message: "Provide a session, a 1–5 star rating, and feedback up to 2000 characters"
    });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [sessions] = await connection.execute(
      `SELECT s.id, s.status, sr.sender_id, sr.receiver_id
       FROM sessions s
       JOIN swap_requests sr ON sr.id = s.request_id
       WHERE s.id = ?
         AND (sr.sender_id = ? OR sr.receiver_id = ?)
       FOR UPDATE`,
      [sessionId, reviewerId, reviewerId]
    );
    if (!sessions.length || sessions[0].status !== "completed") {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: "A completed session with this student is required before reviewing"
      });
    }

    const session = sessions[0];
    const revieweeId = Number(session.sender_id) === reviewerId
      ? Number(session.receiver_id)
      : Number(session.sender_id);
    const [existingReviews] = await connection.execute(
      "SELECT id FROM reviews WHERE session_id = ? AND reviewer_id = ? LIMIT 1",
      [sessionId, reviewerId]
    );
    if (existingReviews.length) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this session"
      });
    }

    await connection.execute(
      `INSERT INTO reviews (session_id, reviewer_id, reviewee_id, rating, comment)
       VALUES (?, ?, ?, ?, ?)`,
      [sessionId, reviewerId, revieweeId, rating, comment]
    );
    await connection.commit();

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully"
    });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this session"
      });
    }
    console.error("Submit review error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to submit review"
    });
  } finally {
    if (connection) connection.release();
  }
};
