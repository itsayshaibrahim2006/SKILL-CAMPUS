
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

    await connection.execute(
      "DELETE FROM student_skills WHERE user_id = ?",
      [userId]
    );

    const allSkills = [
      ...skillsTeaching.map(skill => ({ ...skill, type: "teach" })),
      ...skillsLearning.map(skill => ({ ...skill, type: "learn" }))
    ];

    for (const skill of allSkills) {
      const skillName = skill.name.trim();

      if (!skillName) continue;

      // Find existing skill
      const [rows] = await connection.execute(
        "SELECT id FROM skills WHERE LOWER(skill_name) = LOWER(?)",
        [skillName]
      );

      let skillId;

      if (rows.length > 0) {
        skillId = rows[0].id;
      } else {
        // Add new skill automatically
        const category = skill.category || null;

        const [result] = await connection.execute(
          "INSERT INTO skills (skill_name, category) VALUES (?, ?)",
          [skillName, category]
        );

        skillId = result.insertId;
      }

      await connection.execute(
        `INSERT INTO student_skills
        (user_id, skill_id, skill_type, proficiency)
        VALUES (?, ?, ?, ?)`,
        [
          userId,
          skillId,
          skill.type,
          skill.type === "teach"
            ? (skill.level || null)
            : (skill.targetLevel || null)
        ]
      );
    }

    await connection.commit();

    return res.json({
      success: true,
      message: "Skills saved successfully"
    });

  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Save skills error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to save skills"
    });

  } finally {
    if (connection) connection.release();
  }
};

// GET OTHER STUDENTS AND THEIR TEACHING SKILLS
export const getDiscoverStudents = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT
        u.id AS userId,
        u.name,
        u.college,
        sp.department AS major,
        sp.profile_image AS avatar,
        s.id AS skillId,
        s.skill_name AS skillName,
        s.category,
        ss.skill_type AS skillType,
        ss.proficiency
      FROM users u
      INNER JOIN student_skills ss ON u.id = ss.user_id
      INNER JOIN skills s ON ss.skill_id = s.id
      LEFT JOIN student_profiles sp ON sp.user_id = u.id
      WHERE u.id != ?
      ORDER BY u.name`,
      [req.user.id]
    );

    const studentsMap = new Map();
    const [ratings] = await db.execute(
      `SELECT reviewee_id AS userId, ROUND(AVG(rating), 2) AS rating, COUNT(*) AS totalReviews
       FROM reviews
       GROUP BY reviewee_id`
    );
    const ratingsByUser = new Map(ratings.map(row => [row.userId, row]));

    for (const row of rows) {
      if (!studentsMap.has(row.userId)) {
        const rating = ratingsByUser.get(row.userId);
        studentsMap.set(row.userId, {
          id: row.userId,
          name: row.name,
          college: row.college,
          major: row.major || "",
          avatar: row.avatar || "",
          rating: rating ? Number(rating.rating) : null,
          totalReviews: rating ? Number(rating.totalReviews) : 0,
          skillsTeaching: [],
          skillsLearning: []
        });
      }

      const skill = {
        id: row.skillId,
        name: row.skillName,
        category: row.category,
        level: row.proficiency
      };
      if (row.skillType === "teach") {
        studentsMap.get(row.userId).skillsTeaching.push(skill);
      } else {
        studentsMap.get(row.userId).skillsLearning.push({
          ...skill,
          targetLevel: skill.level
        });
      }
    }

    for (const student of studentsMap.values()) {
      student.skills = student.skillsTeaching;
    }

    res.json({
      success: true,
      students: Array.from(studentsMap.values())
    });

  } catch (error) {
    console.error("Discover students error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch students"
    });
  }
};
// GET LOGGED-IN STUDENT'S TEACHING SKILLS
export const getMyTeachingSkills = async (req, res) => {
  try {
    const userId = req.user.id;

    const [skills] = await db.execute(
      `SELECT
        s.id,
        s.skill_name AS name,
        s.category,
        ss.skill_type AS skillType,
        ss.proficiency AS level
      FROM student_skills ss
      JOIN skills s ON ss.skill_id = s.id
      WHERE ss.user_id = ?
      AND ss.skill_type IN ('teach', 'learn')
      ORDER BY s.skill_name`,
      [userId]
    );

    res.json({
      success: true,
      skills: skills.filter(skill => skill.skillType === "teach"),
      skillsTeaching: skills
        .filter(skill => skill.skillType === "teach")
        .map(({ skillType, ...skill }) => skill),
      skillsLearning: skills
        .filter(skill => skill.skillType === "learn")
        .map(({ skillType, level, ...skill }) => ({
          ...skill,
          targetLevel: level
        }))
    });

  } catch (error) {
    console.error("Get my teaching skills error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your teaching skills"
    });
  }
};

// Find reciprocal one-to-one matches and three-student learning cycles from saved skills.
export const getSmartMatches = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT
        u.id AS userId,
        u.name,
        u.college,
        sp.department AS major,
        sp.profile_image AS avatar,
        ss.skill_type AS skillType,
        s.id AS skillId,
        s.skill_name AS skillName,
        s.category,
        ss.proficiency
      FROM users u
      JOIN student_skills ss ON ss.user_id = u.id
      JOIN skills s ON s.id = ss.skill_id
      LEFT JOIN student_profiles sp ON sp.user_id = u.id
      ORDER BY u.id, s.skill_name`
    );
    const [ratingRows] = await db.execute(
      `SELECT reviewee_id AS userId, ROUND(AVG(rating), 2) AS rating, COUNT(*) AS totalReviews
       FROM reviews
       GROUP BY reviewee_id`
    );
    const ratingsByUser = new Map(ratingRows.map(row => [Number(row.userId), row]));
    const studentsById = new Map();

    for (const row of rows) {
      const userId = Number(row.userId);
      if (!studentsById.has(userId)) {
        const rating = ratingsByUser.get(userId);
        studentsById.set(userId, {
          id: userId,
          name: row.name,
          college: row.college,
          major: row.major || "",
          avatar: row.avatar || "",
          rating: rating ? Number(rating.rating) : null,
          totalReviews: rating ? Number(rating.totalReviews) : 0,
          skillsTeaching: [],
          skillsLearning: []
        });
      }

      const student = studentsById.get(userId);
      const skill = {
        id: Number(row.skillId),
        name: row.skillName,
        category: row.category,
        level: row.proficiency
      };
      if (row.skillType === "teach") {
        student.skillsTeaching.push(skill);
      } else {
        student.skillsLearning.push({
          ...skill,
          targetLevel: skill.level
        });
      }
    }

    const currentUser = studentsById.get(Number(req.user.id));
    if (!currentUser) {
      return res.json({ success: true, matches: [], triangularMatches: [] });
    }

    const everyone = Array.from(studentsById.values());
    const matchingSkills = (teaching, learning) => {
      const learnedNames = new Set(learning.map(skill => skill.name.trim().toLowerCase()));
      return teaching.filter(skill => learnedNames.has(skill.name.trim().toLowerCase()));
    };
    const candidates = everyone.filter(student => student.id !== currentUser.id);
    const matches = candidates.flatMap(student => {
      const youTeach = matchingSkills(currentUser.skillsTeaching, student.skillsLearning);
      const theyTeach = matchingSkills(student.skillsTeaching, currentUser.skillsLearning);
      if (!youTeach.length || !theyTeach.length) return [];
      return [{
        ...student,
        youTeach,
        theyTeach,
        matchCount: youTeach.length + theyTeach.length
      }];
    }).sort((a, b) => b.matchCount - a.matchCount || a.name.localeCompare(b.name));

    const learners = everyone.filter(student =>
      student.skillsLearning.length && student.skillsTeaching.length
    );
    const triangularMatches = [];
    for (const first of matchingSkills(currentUser.skillsLearning, candidates.flatMap(student => student.skillsTeaching))) {
      const firstTeachers = candidates.filter(student =>
        student.skillsTeaching.some(skill => skill.name.trim().toLowerCase() === first.name.trim().toLowerCase())
      );
      for (const firstTeacher of firstTeachers) {
        if (firstTeacher.id === currentUser.id) continue;
        const secondOptions = learners.filter(student =>
          student.id !== currentUser.id &&
          student.id !== firstTeacher.id &&
          matchingSkills(firstTeacher.skillsLearning, student.skillsTeaching).length
        );
        for (const secondTeacher of secondOptions) {
          const closingSkill = matchingSkills(secondTeacher.skillsLearning, currentUser.skillsTeaching)[0];
          if (!closingSkill) continue;
          const firstEdge = matchingSkills(currentUser.skillsLearning, firstTeacher.skillsTeaching)[0];
          const secondEdge = matchingSkills(firstTeacher.skillsLearning, secondTeacher.skillsTeaching)[0];
          if (!firstEdge || !secondEdge) continue;
          triangularMatches.push({
            students: [firstTeacher, secondTeacher],
            exchanges: [
              { learnerName: currentUser.name, teacherName: firstTeacher.name, skill: firstEdge.name },
              { learnerName: firstTeacher.name, teacherName: secondTeacher.name, skill: secondEdge.name },
              { learnerName: secondTeacher.name, teacherName: currentUser.name, skill: closingSkill.name }
            ]
          });
          if (triangularMatches.length >= 5) break;
        }
        if (triangularMatches.length >= 5) break;
      }
      if (triangularMatches.length >= 5) break;
    }

    return res.json({ success: true, matches, triangularMatches });
  } catch (error) {
    console.error("Smart matching error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to calculate student matches"
    });
  }
};