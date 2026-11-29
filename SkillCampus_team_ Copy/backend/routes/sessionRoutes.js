import express from "express";
import {
  completeSession,
  createSession,
  getSessions
} from "../controllers/sessionController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getSessions);
router.post("/", authMiddleware, createSession);
router.patch("/:sessionId/complete", authMiddleware, completeSession);

export default router;
