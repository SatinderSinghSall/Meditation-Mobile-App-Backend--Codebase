import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import meditationRoutes from "./routes/meditationRoutes.js";

/*
 🚀 Backend Server Commands:

 ▶️ Development Mode:
  npm run dev

 ▶️ Production Mode:
  npm start
*/

const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.production"
    : ".env.development";
dotenv.config({ path: envFile });

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.get("/", (req, res) => {
  res.send(
    "🌐 App server / API is running LIVE. Welcome to the Meditation API!"
  );
});

app.use("/api/auth", authRoutes);
app.use("/api/meditation", meditationRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(
    `🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`
  )
);
