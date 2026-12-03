import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.join(__dirname, "data");
const dataFile = path.join(dataDirectory, "wishes.json");

// Allow frontend origin in development or configured CLIENT_ORIGIN
app.use(
cors({
origin: process.env.CLIENT_ORIGIN || ["http://localhost:5173", "http://127.0.0.1:5173"]
})
);
app.use(express.json({ limit: "16kb" }));

async function readWishes() {
await fs.mkdir(dataDirectory, { recursive: true });
try {
const contents = await fs.readFile(dataFile, "utf8");
const parsed = JSON.parse(contents);
return Array.isArray(parsed) ? parsed : [];
} catch (error) {
if (error.code !== "ENOENT") throw error;
await fs.writeFile(dataFile, "[]", "utf8");
return [];
}
}

async function saveWishes(wishes) {
await fs.mkdir(dataDirectory, { recursive: true });
await fs.writeFile(dataFile, JSON.stringify(wishes, null, 2), "utf8");
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
res.json({ status: "ok", message: "Shreya's Birthday API is running!" });
});

// Fetch all guestbook wishes
app.get("/api/wishes", async (_req, res) => {
try {
const wishes = await readWishes();
res.json(wishes);
} catch {
res.status(500).json({ error: "Could not read birthday wishes." });
}
});

// Add a new birthday wish
app.post("/api/wishes", async (req, res) => {
const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

if (!name || !message) {
return res.status(400).json({ error: "Please provide both your name and a birthday wish." });
}
if (name.length > 40) {
return res.status(400).json({ error: "Name must be 40 characters or fewer." });
}
if (message.length > 500) {
return res.status(400).json({ error: "Birthday wish must be 500 characters or fewer." });
}

try {
const wishes = await readWishes();
const newWish = {
id: randomUUID(),
name,
message,
createdAt: new Date().toISOString()
};
wishes.unshift(newWish);
await saveWishes(wishes);
res.status(201).json(newWish);
} catch {
res.status(500).json({ error: "Could not save your wish. Please try again." });
}
});

app.listen(PORT, () => {
  console.log(`🎀 Shreya's Birthday API running at http://localhost:${PORT}`);
});
