import Chat from "../models/Chat.js";
import { generateAIResponse } from "../services/geminiService.js";

export const chatWithAssistant = async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid message.",
      });
    }

    // Save user's message
    const newChat = await Chat.create({
      messages: [
        {
          role: "user",
          content: message.trim(),
        },
      ],
    });

    // Generate AI response using Gemini
    const aiReply = await generateAIResponse(message.trim());

    // Save Gemini's response
    newChat.messages.push({
      role: "assistant",
      content: aiReply,
    });

    await newChat.save();

    res.status(200).json({
      success: true,
      message: "AI response generated successfully!",
      chat: newChat,
    });

  } catch (error) {
    console.error("Assistant Controller Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to generate AI response.",
    });
  }
};