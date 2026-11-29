
import db from "../config/db.js";

// SAVE STUDENT SKILLS
export const saveStudentSkills = async (req, res) => {
  let connection;

  try {
    const userId = req.user.id;
    const { skillsTeaching, skillsLearning } = req.body;

    if (
      !Array.isArray(skillsTeaching) ||
      !Array.isArray(skillsLearning)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid skills data"
      });
    }

    connection = await db.getConnection();
    await connection.beginTransaction();

    // Remove previous skills
    await connection.execute(
      "DELETE FROM student_skills WHERE user_id = ?",
      [userId]
    );

    // Save teaching skills
    for (const skill of skillsTeaching) {
      const [rows] = await connection.execute(
        "SELECT id FROM skills WHERE skill_name = ?",
        [skill.name]
      );

      if (rows.length === 0) {
        throw new Error("Skill not found: " + skill.name);
      }

      await connection.execute(
        `INSERT INTO student_skills
        (user_id, skill_id, skill_type, proficiency)
        VALUES (?, ?, 'teach', ?)`,
        [userId, rows[0].id, skill.level || null]
      );
    }

    // Save learning skills
    for (const skill of skillsLearning) {
      const [rows] = await connection.execute(
        "SELECT id FROM skills WHERE skill_name = ?",
        [skill.name]
      );

      if (rows.length === 0) {
        throw new Error("Skill not found: " + skill.name);
      }

      await connection.execute(
        `INSERT INTO student_skills
        (user_id, skill_id, skill_type, proficiency)
        VALUES (?, ?, 'learn', ?)`,
        [userId, rows[0].id, skill.targetLevel || null]
      );
    }

    await connection.commit();

    return res.json({
      success: true,
      message: "Skills saved successfully"
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Save skills error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to save skills"
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};
