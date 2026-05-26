const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    description: String,
    category: {
      type: String,
      enum: [
        "workshop",
        "seminar",
        "hackathon",
        "sports",
        "cultural",
        "academic",
        "other",
      ],
      required: true,
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    venue: String,
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    maxCapacity: {
      type: Number,
      required: true,
    },
    registeredCount: {
      type: Number,
      default: 0,
    },
    xpReward: {
      type: Number,
      default: 10,
    },
    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed", "cancelled"],
      default: "upcoming",
    },
    bannerImage: String,
    tags: [String],
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

eventSchema.index({ category: 1, startDate: 1 });
eventSchema.index({ organizer: 1 });

module.exports = mongoose.model("Event", eventSchema);
