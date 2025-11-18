import mongoose from "mongoose";

const meditationEntrySchema = new mongoose.Schema({
  minutes: { type: Number, required: true },
  date: { type: Date, required: true },
  sessionId: { type: String },
  meditationId: { type: String },
  title: { type: String },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  meditationHistory: [meditationEntrySchema],

  totalMinutes: { type: Number, default: 0 },
  totalSessions: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },

  currentStreak: { type: Number, default: 0 },
  lastMeditationDate: { type: Date },
});

export default mongoose.model("User", userSchema);
