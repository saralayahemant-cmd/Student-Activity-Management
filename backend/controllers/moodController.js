const Mood = require("../models/Mood");
const User = require("../models/User");
const XPTransaction = require("../models/XPTransaction");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const checkIn = asyncHandler(async (req, res) => {
  const { mood, note } = req.body;
  const userId = req.user._id;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existingToday = await Mood.findOne({
    student: userId,
    date: { $gte: today },
  });

  if (existingToday) {
    throw new ApiError(400, "Already checked in today");
  }

  const moodEntry = await Mood.create({
    student: userId,
    mood,
    note,
    date: new Date(),
  });

  await User.findByIdAndUpdate(userId, { $inc: { totalXP: 5 } });

  await XPTransaction.create({
    student: userId,
    amount: 5,
    reason: "mood_checkin",
    referenceId: userId,
    referenceModel: "User",
  });

  res.json(new ApiResponse(201, moodEntry, "Mood checked in"));
});

const getMyMoods = asyncHandler(async (req, res) => {
  const moods = await Mood.find({ student: req.user._id }).sort({ date: -1 });

  res.json(new ApiResponse(200, moods, "Moods fetched"));
});

const getMoodTimeline = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const moods = await Mood.find({
    student: req.user._id,
    date: { $gte: startDate },
  }).sort({ date: -1 });

  const timeline = {};
  moods.forEach((mood) => {
    const dateKey = mood.date.toISOString().split("T")[0];
    if (!timeline[dateKey]) {
      timeline[dateKey] = mood;
    }
  });

  res.json(new ApiResponse(200, timeline, "Mood timeline fetched"));
});

module.exports = {
  checkIn,
  getMyMoods,
  getMoodTimeline,
};
