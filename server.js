
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4001;

// Security + logs
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// In-memory inbox (demo)
const inbox = [];

// API: contact form
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "name, email, message required" });
  }
  const item = {
    id: inbox.length + 1,
    name: String(name).trim(),
    email: String(email).trim(),
    message: String(message).trim(),
    time: new Date().toISOString()
  };
  inbox.push(item);
  res.status(201).json({ ok: true, data: item });
});

// Health
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "portfolio-4001", inbox: inbox.length, time: new Date().toISOString() });
});

// Static
app.use(express.static(path.join(__dirname, "public")));

// Fallback to index.html (for client-side routing if needed)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Portfolio running on http://localhost:${PORT}`);
});
