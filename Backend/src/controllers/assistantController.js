
import Chat from "../models/Chat.js";
import { generateAIResponse } from "../services/geminiService.js";

export const chatWithAssistant = async (req, res) => {
  try {
    const { message, chatId } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid message.",
      });
    }

    let chat;

    // Find existing conversation or create a new one
    if (chatId) {
      chat = await Chat.findById(chatId);

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Conversation not found.",
        });
      }
    } else {
      chat = await Chat.create({
        messages: [],
      });
    }

    // Get previous conversation history
    const conversationHistory = chat.messages.map((item) => ({
      role: item.role,
      content: item.content,
    }));

    // Save current user message
    chat.messages.push({
      role: "user",
      content: message.trim(),
    });

    await chat.save();

    // Generate AI response with conversation history
    const aiReply = await generateAIResponse(
      message.trim(),
      conversationHistory
    );

    // Save AI response
    chat.messages.push({
      role: "assistant",
      content: aiReply,
    });

    await chat.save();

    return res.status(200).json({
      success: true,
      message: "AI response generated successfully!",
      chatId: chat._id,
      chat,
    });

  } catch (error) {
    console.error("Assistant Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response.",
    });
  }
};
