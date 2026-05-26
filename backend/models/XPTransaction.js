const mongoose = require("mongoose");

const xpTransactionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
      enum: ["event_registration", "mood_checkin", "badge_earned", "other"],
      required: true,
    },
    referenceId: mongoose.Schema.Types.ObjectId,
    referenceModel: String,
  },
  { timestamps: true },
);

xpTransactionSchema.index({ student: 1, createdAt: -1 });

module.exports = mongoose.model("XPTransaction", xpTransactionSchema);
