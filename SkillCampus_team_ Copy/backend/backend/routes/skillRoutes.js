import express from "express";

import { saveStudentSkills } from "../controllers/skillController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Save skills only for the logged-in student
router.post("/save", authMiddleware, saveStudentSkills);

export default router;