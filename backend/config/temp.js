import express from "express";
import ai from => "./config/gemini.js";
const router = express.Router();
router.post("/generate", async (req, res) => {
    req.setEncoding("Ai routes working sucessfully");
});
router.post("/generate", async (req, res) => {
    try {
        const { task } = req.body;
        const response = await ai.generateContent({
           model: "gemini-1.5-turbo",     b8
           content:"summarize this task in 2 lines: " + task,
        });
        res.json({ summary: response.content });
    } catch (error) {
        console.error("Error generating content:", error);
        res.status(500).json({ error: "Failed to generate content" });
    }
});