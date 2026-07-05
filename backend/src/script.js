import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import cors from "cors";

const app = express();
app.use(express.json());

dotenv.config();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "Clerk-Redirect-To",
      "Clerk-Token",
    ],
  }),
);

const client = new OpenAI();

app.get("/", async (req, res) => {
  res.send("Server is being hit");
});

app.post("/api/chat", async (req, res) => {
  const { message, activePersonaId, history = [] } = req.body;
  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: message,
    });

    return res.status(200).json({ output: response.output_text });
  } catch (error) {
    return res
      .status(400)
      .json(
        `An error occurred while trying to generate a response: ${error.message}`,
      );
  }
});

app.listen(process.env.PORT || 8000, () => {
  console.log("Server is up and running on port: ", process.env.PORT);
});
