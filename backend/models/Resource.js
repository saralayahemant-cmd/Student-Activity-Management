const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["room", "equipment"],
      required: true,
    },
    capacity: Number,
    location: String,
    availabilitySlots: [
      {
        dayOfWeek: Number,
        startTime: String,
        endTime: String,
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Resource", resourceSchema);
