
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getTeenChefTip(nutrientName: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide one extremely creative, short, and fun "Chef's Tip" for a teenager learning to cook foods rich in ${nutrientName}. Make it encouraging and use modern slang appropriate for a 15-year-old. Maximum 3 sentences.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text || "Keep cooking and stay healthy!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Cooking is a vibe! Keep experimenting with healthy ingredients.";
  }
}
