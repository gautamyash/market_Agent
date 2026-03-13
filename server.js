import dotenv from "dotenv";
dotenv.config();

import express from "express";
import bodyParser from "body-parser";
import { handleAI } from "./aiAgent.js";

const app = express();

// Twilio sends urlencoded data
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/whatsapp", async (req, res) => {
  const incomingMsg = req.body.Body;
  const from = req.body.From;

  console.log("Incoming:", incomingMsg);

  // Reply instantly to Twilio
  res.set("Content-Type", "text/xml");
  res.send(`
<Response>
<Message>Let me check that for you...</Message>
</Response>
`);

  try {
    const reply = await handleAI(incomingMsg, from);
    console.log("AI reply:", reply);
  } catch (err) {
    console.error(err);
  }
});

app.get("/", (req, res) => {
  res.send("AI WhatsApp Bot Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
