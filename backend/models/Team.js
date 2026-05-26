const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        role: {
          type: String,
          enum: ["member", "co-lead"],
          default: "member",
        },
      },
    ],
    joinRequests: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        status: {
          type: String,
          enum: ["pending", "approved", "rejected"],
          default: "pending",
        },
      },
    ],
    announcements: [
      {
        content: String,
        createdAt: Date,
      },
    ],
    checklist: [
      {
        item: String,
        completed: Boolean,
      },
    ],
  },
  { timestamps: true },
);

teamSchema.index({ leader: 1 });

module.exports = mongoose.model("Team", teamSchema);
