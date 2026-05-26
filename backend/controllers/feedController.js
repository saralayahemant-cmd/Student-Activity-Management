const FeedEvent = require("../models/FeedEvent");
const User = require("../models/User");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getFeed = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  const feed = await FeedEvent.find()
    .populate("student", "name avatar email")
    .populate("likes", "name avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await FeedEvent.countDocuments();

  res.json(
    new ApiResponse(
      200,
      {
        feed,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Feed fetched",
    ),
  );
});

const likeFeedEvent = asyncHandler(async (req, res) => {
  const feedEventId = req.params.id;
  const userId = req.user._id;

  const feedEvent = await FeedEvent.findById(feedEventId);
  if (!feedEvent) {
    throw new ApiError(404, "Feed event not found");
  }

  const hasLiked = feedEvent.likes.includes(userId);

  if (hasLiked) {
    feedEvent.likes = feedEvent.likes.filter(
      (id) => id.toString() !== userId.toString(),
    );
  } else {
    feedEvent.likes.push(userId);
  }

  await feedEvent.save();

  res.json(
    new ApiResponse(200, feedEvent, hasLiked ? "Like removed" : "Liked"),
  );
});

const getSuggestedStudents = asyncHandler(async (req, res) => {
  const students = await User.find({ role: "student" })
    .limit(5)
    .select("name avatar email department");

  res.json(new ApiResponse(200, students, "Suggested students fetched"));
});

module.exports = {
  getFeed,
  likeFeedEvent,
  getSuggestedStudents,
};
