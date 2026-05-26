const mongoose = require("mongoose");

const moodSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mood: {
      type: String,
      enum: ["awful", "bad", "neutral", "good", "great"],
      required: true,
    },
    note: String,
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

moodSchema.index({ student: 1, date: -1 }, { unique: false });

module.exports = mongoose.model("Mood", moodSchema);
