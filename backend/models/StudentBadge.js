const mongoose = require("mongoose");

const studentBadgeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    badge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Badge",
      required: true,
    },
    unlockedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

studentBadgeSchema.index({ student: 1 });

module.exports = mongoose.model("StudentBadge", studentBadgeSchema);
