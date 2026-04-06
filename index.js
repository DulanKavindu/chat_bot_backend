import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();

app.use(cors());
app.use(express.json());

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || "AIzaSyDW7GLN279D_sLabX_np31YkLLnSEOynQ8";
const client = new GoogleGenerativeAI(GOOGLE_API_KEY);

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    console.log("User Message:", message);

    const model = client.getGenerativeModel({ model: "gemini-1.5-pro" });
    const result = await model.generateContent(message);
    const aiReply = result.response.text();
    
    console.log("AI Reply:", aiReply);
    res.json({ reply: aiReply });

  } catch (error) {
    console.error("Server Error:", error.message || error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});


app.listen(5000, () => {
  console.log(` Server running on port5000}`);
});