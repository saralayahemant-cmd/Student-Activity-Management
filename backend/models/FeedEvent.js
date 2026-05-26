const mongoose = require("mongoose");

const feedEventSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "joined_event",
        "earned_badge",
        "created_team",
        "joined_team",
        "completed_checkin",
        "booked_resource",
        "posted_photo",
      ],
      required: true,
    },
    content: String,
    image: String,
    referenceId: mongoose.Schema.Types.ObjectId,
    referenceModel: String,
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true },
);

feedEventSchema.index({ createdAt: -1 });

module.exports = mongoose.model("FeedEvent", feedEventSchema);
