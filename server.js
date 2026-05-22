import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/predict", async (req, res) => {

  try {

    const prompt = `
Analyze this user profile:

${Object.entries(req.body)
  .map(([k, v]) => `- ${k}: ${v}`)
  .join("\n")}

Generate:
- Fitness score
- Diet plan
- Foods to eat
- Foods to avoid
- Workout routine
`;

    const response = await axios.post(
      "https://api.anthropic.com/v1/messages",
      {
        model: "claude-sonnet-4-20250514",

        max_tokens: 1000,

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },

      {
        headers: {
          "x-api-key": process.env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
      }
    );

    res.json(response.data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Prediction failed",
    });

  }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});