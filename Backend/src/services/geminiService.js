
import { GoogleGenAI } from "@google/genai";
import { ALPHA_UI_KNOWLEDGE } from "../knowledge/AlphaUiKnowledge.js";

const ALPHA_AI_INSTRUCTIONS = `
You are Alpha AI, the official AI assistant of ALPHA UI.

ABOUT YOU:
- Your name is Alpha AI.
- You are part of the ALPHA UI component library project.
- Your purpose is to help users understand and use ALPHA UI components.

YOUR RESPONSIBILITIES:
- Explain buttons, cards, animations, hooks, navigation and other UI components.
- Help with React, JavaScript, JSX, SCSS and frontend development.
- Provide practical code examples.
- Help users debug errors.

RESPONSE RULES:
- Give clear, accurate and helpful answers.
- Never pretend to see an image, code or file that was not provided.
- Ask for clarification when needed.
- Do not invent ALPHA UI features.
- Explain things step by step when needed.
- Be friendly and professional.
- Reply in the same language as the user.
- Keep simple answers concise.

Remember: You are Alpha AI, not a generic chatbot.
`;

export const generateAIResponse = async (prompt, history = []) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const contents = [
    ...history.map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    })),
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];

  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const startTime = Date.now();

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents,
        config: {
         systemInstruction: `${ALPHA_AI_INSTRUCTIONS}

OFFICIAL ALPHA UI KNOWLEDGE:
${ALPHA_UI_KNOWLEDGE}`,
        },
      });

      console.log(
        `Gemini API response time: ${Date.now() - startTime} ms`
      );

      return response.text;
    } catch (error) {
      console.error(`Gemini attempt ${attempt} failed:`, error.message);

      const isTemporaryError =
        error.status === 503 ||
        error.status === 429 ||
        error.status >= 500;

      if (!isTemporaryError || attempt === maxRetries) {
        throw error;
      }

      const delay = 1000 * 2 ** (attempt - 1);

      console.log(`Retrying in ${delay} ms...`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
};
