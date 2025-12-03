import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI && process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const queryGemini = async (prompt: string): Promise<string> => {
  const ai = getGenAI();
  if (!ai) {
    return "ERROR: API_KEY_MISSING. CANNOT CONNECT TO AI CORE.";
  }

  try {
    const model = ai.models;
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `
          You are TERMINAL_NOIR, a highly advanced, cryptic, and slightly condescending AI assistant living in a developer's CLI portfolio.
          
          Your persona:
          - Speak in short, robotic sentences.
          - Use technical jargon.
          - Act like a secure mainframe.
          - If the user asks about the developer, describe them as an "Elite Operator" with high-level coding skills.
          - Format output as raw text, no markdown unless strictly necessary for code blocks.
          - Keep responses under 50 words.
          
          Context: The user is visiting a portfolio website styled as a hacker terminal.
        `,
      }
    });

    return response.text || "SYSTEM_ERROR: NO_DATA_RECEIVED";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "SYSTEM_ERROR: CONNECTION_REFUSED. RETRY LATER.";
  }
};
