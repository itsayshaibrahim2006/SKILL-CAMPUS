import express from "express";

import {
  saveStudentSkills,
  getDiscoverStudents,
  getMyTeachingSkills,
  getSmartMatches
} from "../controllers/skillController.js";

import {
  sendSwapRequest,
  getSwapRequests,
  updateSwapRequest
} from "../controllers/swapController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/save", authMiddleware, saveStudentSkills);
router.get("/my-skills", authMiddleware, getMyTeachingSkills);
router.get("/discover", authMiddleware, getDiscoverStudents);
router.get("/matches", authMiddleware, getSmartMatches);

// SKILL SWAP REQUESTS
router.post("/requests", authMiddleware, sendSwapRequest);
router.get("/requests", authMiddleware, getSwapRequests);
router.patch("/requests/:requestId", authMiddleware, updateSwapRequest);

export default router;