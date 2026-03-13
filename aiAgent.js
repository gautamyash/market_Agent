import dotenv from "dotenv";
dotenv.config();

import axios from "axios";
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN,
);

export async function handleAI(message, phone) {
  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "phi3",
      prompt: `
You are an AI assistant for Pet House Q8 in Kuwait.

You help customers with:
- dog & cat grooming
- lost pets
- custom pet tags
- pet product delivery
- booking grooming appointments

Customer message: ${message}

Respond clearly and briefly.
`,
      stream: false,
    });

    const reply = response.data.response.trim();

    await client.messages.create({
      from: "whatsapp:+14155238886",
      to: phone,
      body: reply,
    });

    return reply;
  } catch (error) {
    console.error("AI error:", error);
  }
}
