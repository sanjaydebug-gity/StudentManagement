import getAiClient from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const askGemini = async (req, res, next) => {
    try {
        const { question } = req.body;
        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({ message: "Enter the question", success: false });
        }
        const ai = getAiClient();
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });
        const ans = sanitizeOutput(response.text || "");
        return res.status(200).json({ success: true, ans });
    } catch (error) {
        next(error);
    }
};

export default askGemini;