import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";

import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import chatRoutes from "./routes/chat.route.js";

import { connectDB } from "./lib/db.js";

const app = express();

// ✅ Render-compatible port
const PORT = process.env.PORT || 5001;

// ✅ Fix __dirname for ES modules
const __dirname = path.resolve();


// =======================================================
// 🔐 CORS — Production + Local both work
// =======================================================

const allowedOrigins = [
  "http://localhost:5173",
  "https://saffatchat.onrender.com", // 🔴 change if domain changes
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS blocked"));
      }
    },
    credentials: true,
  })
);


// =======================================================
// 🧠 Middlewares
// =======================================================

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// =======================================================
// 🔗 API Routes
// =======================================================

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);


// =======================================================
// 🌐 Serve Frontend (Vite build)
// =======================================================

if (process.env.NODE_ENV === "production") {
  const frontendPath = path.join(__dirname, "../frontend/dist");

  app.use(express.static(frontendPath));

  // SPA fallback
  app.get("*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}


// =======================================================
// 🚀 Start Server AFTER DB Connected
// =======================================================

const startServer = async () => {
  try {
    await connectDB(); // 🔴 MUST connect before listen

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();