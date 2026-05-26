const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    issuedDate: {
      type: Date,
      default: Date.now,
    },
    certificateNumber: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true },
);

certificateSchema.index({ student: 1 });

module.exports = mongoose.model("Certificate", certificateSchema);
