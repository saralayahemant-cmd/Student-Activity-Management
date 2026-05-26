const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "badge_earned",
        "event_reminder",
        "team_invite",
        "booking_status",
        "team_announcement",
      ],
      required: true,
    },
    title: String,
    message: String,
    read: {
      type: Boolean,
      default: false,
    },
    referenceId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true },
);

notificationSchema.index({ recipient: 1, read: 1 });

module.exports = mongoose.model("Notification", notificationSchema);
