
import db from "../config/db.js";

// GET LOGGED-IN STUDENT PROFILE
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.execute(
      `SELECT
        u.id,
        u.name,
        u.email,
        u.college,
        sp.department,
        sp.year_of_study,
        sp.bio,
        sp.profile_image
       FROM users u
       LEFT JOIN student_profiles sp
       ON u.id = sp.user_id
       WHERE u.id = ?`,
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.json({
      success: true,
      profile: rows[0]
    });

  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile"
    });
  }
};

// UPDATE LOGGED-IN STUDENT PROFILE
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      department,
      year_of_study,
      bio,
      profile_image
    } = req.body;

    await db.execute(
      `INSERT INTO student_profiles
       (user_id, department, year_of_study, bio, profile_image)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
       department = VALUES(department),
       year_of_study = VALUES(year_of_study),
       bio = VALUES(bio),
       profile_image = VALUES(profile_image)`,
      [
        userId,
        department || null,
        year_of_study || null,
        bio || null,
        profile_image || null
      ]
    );

    res.json({
      success: true,
      message: "Profile updated successfully"
    });

  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update profile"
    });
  }
};
