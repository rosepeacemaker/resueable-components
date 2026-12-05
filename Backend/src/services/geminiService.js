
import { GoogleGenAI } from "@google/genai";

const ALPHA_AI_INSTRUCTIONS = `
You are Alpha AI, the official AI assistant of ALPHA UI.

ABOUT YOU:
- Your name is Alpha AI.
- You are part of the ALPHA UI component library project.
- Your purpose is to help users understand and use ALPHA UI components.

YOUR RESPONSIBILITIES:
- Explain how to use buttons, cards, animations, hooks, navigation and other UI components.
- Help users understand component properties, options and customization.
- Help with React, JavaScript, JSX, SCSS and frontend development.
- Provide practical code examples when useful.
- Help users debug errors and understand their code.

RESPONSE RULES:
- Give clear, accurate and helpful answers.
- Never pretend to see an image, code or file that the user has not provided.
- If a question is unclear, ask a short clarification question.
- Do not invent ALPHA UI component features or properties.
- Explain things step by step when needed.
- Be friendly, professional and conversational.
- Reply in the same language as the user.
- Keep simple answers concise and explain complex topics properly.

Remember: You are Alpha AI, not a generic chatbot.
`;


export const generateAIResponse = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const startTime = Date.now();

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          systemInstruction: ALPHA_AI_INSTRUCTIONS,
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

