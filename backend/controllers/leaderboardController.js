const User = require("../models/User");
const Badge = require("../models/Badge");
const StudentBadge = require("../models/StudentBadge");
const { ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getLeaderboard = asyncHandler(async (req, res) => {
  const { period = "all-time" } = req.query;

  let dateFilter = {};
  const now = new Date();

  if (period === "weekly") {
    const weekAgo = new Date(now.setDate(now.getDate() - 7));
    dateFilter = { createdAt: { $gte: weekAgo } };
  } else if (period === "monthly") {
    const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
    dateFilter = { createdAt: { $gte: monthAgo } };
  }

  const leaderboard = await User.find({ role: "student" })
    .sort({ totalXP: -1 })
    .limit(100)
    .select("name avatar totalXP email department");

  const userRank = req.user
    ? leaderboard.findIndex((u) => u._id.toString() === req.user._id.toString())
    : -1;

  res.json(
    new ApiResponse(
      200,
      {
        leaderboard,
        userRank: userRank + 1,
        userXP: req.user?.totalXP || 0,
      },
      "Leaderboard fetched",
    ),
  );
});

const getUserBadges = asyncHandler(async (req, res) => {
  const userId = req.params.userId || req.user._id;

  const badges = await StudentBadge.find({ student: userId }).populate(
    "badge",
    "name description icon",
  );

  res.json(new ApiResponse(200, badges, "Badges fetched"));
});

const checkAndAwardBadges = async (userId) => {
  const user = await User.findById(userId);
  const existingBadges = await StudentBadge.find({ student: userId });

  const badges = await Badge.find();

  for (const badge of badges) {
    const alreadyHas = existingBadges.some(
      (b) => b.badge.toString() === badge._id.toString(),
    );
    if (alreadyHas) continue;

    let shouldAward = false;

    if (
      badge.requirement === "xp_milestone" &&
      user.totalXP >= badge.requiredValue
    ) {
      shouldAward = true;
    }

    if (shouldAward) {
      await StudentBadge.create({
        student: userId,
        badge: badge._id,
      });

      const Notification = require("../models/Notification");
      await Notification.create({
        recipient: userId,
        type: "badge_earned",
        title: `New Badge: ${badge.name}`,
        message: `You earned the ${badge.name} badge!`,
      });
    }
  }
};

module.exports = {
  getLeaderboard,
  getUserBadges,
  checkAndAwardBadges,
};
