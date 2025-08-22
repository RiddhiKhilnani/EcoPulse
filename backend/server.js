const express = require("express");
const cors = require("cors");
const fs = require("fs-extra");
const path = require("path");

const app = express();
const PORT = 5000;
const EVENTS_FILE = path.join(__dirname, "events.json");

app.use(cors());
app.use(express.json());

// Read events from JSON file
const readEvents = async () => {
  try {
    const data = await fs.readFile(EVENTS_FILE, "utf8");
    return JSON.parse(data || "[]");
  } catch {
    return [];
  }
};

// Write events to JSON file
const writeEvents = async (events) => {
  await fs.writeFile(EVENTS_FILE, JSON.stringify(events, null, 2));
};

// GET all events
app.get("/api/events", async (req, res) => {
  const events = await readEvents();
  res.json(events);
});

// POST new event
app.post("/api/events", async (req, res) => {
  const events = await readEvents();
  events.push(req.body);
  await writeEvents(events);
  res.status(201).json(req.body);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
