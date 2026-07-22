require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("."));

app.post("/api/chat", async (req, res) => {
    try {
        const { system, messages } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: "messages array required" });
        }

        const groqMessages = [
            { role: "system", content: system || "You are a helpful assistant." },
            ...messages.map((m) => ({ role: m.role, content: m.content }))
        ];

        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: groqMessages
            })
        });

        if (!groqResponse.ok) {
            const errText = await groqResponse.text();
            console.error("Groq API error:", errText);
            return res.status(502).json({ error: "Groq API request failed" });
        }

        const data = await groqResponse.json();
        const reply = data.choices?.[0]?.message?.content || "Sorry, no response generated.";

        res.json({ reply });

    } catch (error) {
        console.error("Server error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});