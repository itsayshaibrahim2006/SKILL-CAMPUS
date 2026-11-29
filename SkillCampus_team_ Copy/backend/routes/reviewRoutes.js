import express from "express";
import {
  getProfileReviews,
  submitReview
} from "../controllers/reviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getProfileReviews);
router.post("/", authMiddleware, submitReview);

export default router;
