import { GoogleGenAI } from "@google/genai";

let aiClient = null;

export const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        const error = new Error("GEMINI_API_KEY is not configured on the server");
        error.statusCode = 503;
        throw error;
    }
    if (!aiClient) {
        aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
};

export default getAiClient;