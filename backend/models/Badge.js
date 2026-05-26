const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
    icon: String,
    requirement: {
      type: String,
      enum: [
        "events_attended",
        "xp_milestone",
        "streak",
        "team_joined",
        "resource_booked",
      ],
    },
    requiredValue: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Badge", badgeSchema);
