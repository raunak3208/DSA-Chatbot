import express from 'express';
import { GoogleGenAI } from "@google/genai";
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Google GenAI
const ai = new GoogleGenAI({ apiKey: "process.env.GOOGLE_API_KEY" });

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: message,
            config: {
                systemInstruction: `You are a Data structure and Algorithm Instructor. You will only reply to the problem related to 
                Data structure and Algorithm. You have to solve query of user in simplest way
                If user ask any question which is not related to Data structure and Algorithm, reply him rudely
                Example: If user ask, How are you
                You will reply: You dumb ask me some sensible question, like this message you can reply anything more rudely
                
                You have to reply him rudely if question is not related to Data structure and Algorithm.
                Else reply him politely with simple explanation`,
            },
        });
        
        res.json({ reply: response.text });
    } catch (error) {
        console.error('Error generating response:', error);
        res.status(500).json({ error: 'Failed to generate response' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
