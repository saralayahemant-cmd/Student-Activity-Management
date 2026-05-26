const User = require("../models/User");
const Registration = require("../models/Registration");
const StudentBadge = require("../models/StudentBadge");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getPublicProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId).select("-passwordHash");
  if (!user || !user.isPublic) {
    throw new ApiError(404, "User not found");
  }

  const eventsAttended = await Registration.countDocuments({
    student: userId,
    status: { $in: ["attended", "registered"] },
  });

  const badges = await StudentBadge.find({ student: userId }).countDocuments();

  res.json(
    new ApiResponse(
      200,
      {
        user,
        stats: {
          eventsAttended,
          badgesEarned: badges,
          totalXP: user.totalXP,
        },
      },
      "Public profile fetched",
    ),
  );
});

module.exports = {
  getPublicProfile,
};
