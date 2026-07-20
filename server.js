const express = require("express");
const cors = require("cors");
const { Ollama }= require("ollama");

const ollama = new Ollama({
    host: "http://127.0.0.1:11434",
});

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ask-ai", async (req, res) => {
const question = req.body.question.toLowerCase();
  let hostel;

  if (
    question.includes("120") ||
    question.includes("cheap") ||
    question.includes("affordable") ||
    question.includes("budget")
  ) {

    hostel = {
        name: "Peace Hostel",
        price: "₦120,000",
        features: [
            "✅ Verified",
            "⚡ 24/7 Electricity",
            "🚶 5 minutes to KWASU"
        ]
    };

} else if (

    question.includes("150") ||
    question.includes("wifi") ||
    question.includes("wi-fi") ||
    question.includes("borehole") ||
    question.includes("internet")

) {

    hostel = {
        name: "Divine Lodge",
        price: "₦150,000",
        features: [
            "✅ Verified",
            "📶 Wi-Fi",
            "💧 Borehole Water",
            "⚡ 24/7 Electricity"
        ]
    };

} else if (

    question.includes("180") ||
    question.includes("security") ||
    question.includes("safe") ||
    question.includes("running water")

) {

    hostel = {
        name: "Success Hostel",
        price: "₦180,000",
        features: [
            "✅ Verified",
            "💧 Running Water",
            "🛡️ Security",
            "⚡ 24/7 Electricity"
        ]
    };

} else {

    hostel = {
        name: "Peace Hostel",
        price: "₦120,000",
        features: [
            "✅ Verified",
            "⚡ 24/7 Electricity",
            "🚶 5 minutes to KWASU"
        ]
    };

}

    try {

        const response = await ollama.chat({

            model: "gemma3:1b",

            messages: [
                {
                    role: "user",
                    content: `
                    You are KWASUCrib AI.

                    Hostel:
                    ${hostel.name}

                    Features:
                    ${hostel.features.join(", ")}

                    Reply in ONE sentence only.
                    Do NOT invent any feature.
                    Maximum 15 words.
                    `
                }
            ],

                options: {
                    num_predict: 12,
                    temperature: 0,
                    top_k: 10,
                    top_p: 0.8,
                    repeat_penalty: 1.1
                }

                });

                res.json({
                    hostel,
                    ai: response.message.content.trim()
                });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            hostel,
            ai: "AI explanation unavailable."
        });

    }

});

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});