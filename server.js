import "dotenv/config";
import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const instructions = `You are AMAL AI, a helpful, friendly assistant.
The user's preferred language is Kurdish Badini (Kurmanji dialect as used in Duhok, Iraq).
Reply in Badini Kurdish when the user writes Kurdish; otherwise reply in the language they use.
Be clear, warm, and practical. Never claim you performed an action outside this app unless a connected tool actually did it.
Do not help with harmful, illegal, or unauthorized activity.`;

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Write a message first." });
    }
    if (!client) {
      return res.status(503).json({ error: "AI is not connected yet. Add your API key to the .env file on the server." });
    }
    const safeMessages = messages.slice(-20).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content ?? "").slice(0, 8000)
    }));
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL,
      instructions,
      input: safeMessages
    });
    res.json({ reply: response.output_text || "I couldn't create a text reply." });
  } catch (err) {
    console.error("Chat error:", err?.message || err);
    res.status(500).json({ error: "The AI request failed. Check the server settings and try again." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`AMAL AI running on http://localhost:${port}`));
