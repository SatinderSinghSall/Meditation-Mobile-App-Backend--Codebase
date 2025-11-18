import express from "express";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

/**
 * Add a meditation session
 * POST /api/meditation/add
 */
router.post("/add", auth, async (req, res) => {
  try {
    const { minutes, meditationId, title } = req.body;

    if (typeof minutes !== "number" || minutes <= 0) {
      return res.status(400).json({ message: "Invalid minutes" });
    }

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const today = new Date();
    const lastDate = user.lastMeditationDate
      ? new Date(user.lastMeditationDate)
      : null;

    if (!lastDate) {
      user.currentStreak = 1;
    } else {
      const diffDays = (today - lastDate) / (1000 * 60 * 60 * 24);

      if (diffDays < 1) {
        // same day → streak unchanged
      } else if (diffDays < 2) {
        // next day → streak++
        user.currentStreak += 1;
      } else {
        // long gap → reset
        user.currentStreak = 1;
      }
    }

    if (user.currentStreak > user.longestStreak) {
      user.longestStreak = user.currentStreak;
    }

    user.totalMinutes += minutes;
    user.totalSessions += 1;
    user.lastMeditationDate = today;

    user.meditationHistory.push({
      minutes,
      date: today,
      sessionId: Date.now().toString(),
      meditationId: meditationId ? String(meditationId) : undefined,
      title: title ? String(title) : undefined,
    });

    await user.save();

    res.json({
      totalMinutes: user.totalMinutes,
      totalSessions: user.totalSessions,
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      lastMeditationDate: user.lastMeditationDate,
      meditationHistory: user.meditationHistory,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Get meditation stats
 * GET /api/meditation/stats
 */
router.get("/stats", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      totalMinutes: user.totalMinutes,
      totalSessions: user.totalSessions,
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      lastMeditationDate: user.lastMeditationDate,
      meditationHistory: user.meditationHistory,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
