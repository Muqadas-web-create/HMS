// Run: npm init -y && npm i express node-fetch cors
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // allow all origins
app.use(express.json()); // parse JSON

// GET reviews
app.get("/api/rooms/:roomId/reviews", async (req, res) => {
  const { roomId } = req.params;
  try {
    const response = await fetch(`https://hms.itscripto.com/api/rooms/${roomId}/reviews`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST review
app.post("/api/rooms/:roomId/reviews", async (req, res) => {
  const { roomId } = req.params;
  try {
    const response = await fetch(`https://hms.itscripto.com/api/rooms/${roomId}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log("Proxy server running on http://localhost:3001"));
