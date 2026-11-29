import express from "express";
import { chatWithAssistant } from "../controllers/assistantController.js";

const router = express.Router();

// AI Assistant chat route
router.post("/chat", chatWithAssistant);


router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ALPHA UI Assistant API is healthy!",
  });
});

export default router;