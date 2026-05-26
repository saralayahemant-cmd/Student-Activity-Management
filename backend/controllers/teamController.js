const Team = require("../models/Team");
const FeedEvent = require("../models/FeedEvent");
const Notification = require("../models/Notification");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getAllTeams = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  const total = await Team.countDocuments();
  const teams = await Team.find()
    .populate("leader", "name avatar email")
    .populate("members.student", "name avatar email")
    .skip(skip)
    .limit(parseInt(limit));

  res.json(
    new ApiResponse(
      200,
      {
        teams,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Teams fetched",
    ),
  );
});

const getTeamById = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id)
    .populate("leader", "name avatar email")
    .populate("members.student", "name avatar email")
    .populate("joinRequests.student", "name avatar email");

  if (!team) {
    throw new ApiError(404, "Team not found");
  }

  res.json(new ApiResponse(200, team, "Team fetched"));
});

const createTeam = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const team = await Team.create({
    name,
    description,
    leader: req.user._id,
    members: [
      {
        student: req.user._id,
        role: "member",
      },
    ],
  });

  await FeedEvent.create({
    student: req.user._id,
    type: "created_team",
    content: `Created team ${name}`,
    referenceId: team._id,
    referenceModel: "Team",
  });

  res.json(new ApiResponse(201, team, "Team created"));
});

const joinTeam = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const team = await Team.findById(id);
  if (!team) {
    throw new ApiError(404, "Team not found");
  }

  const isMember = team.members.some(
    (m) => m.student.toString() === userId.toString(),
  );
  if (isMember) {
    throw new ApiError(400, "Already a member of this team");
  }

  const existingRequest = team.joinRequests.find(
    (r) => r.student.toString() === userId.toString() && r.status === "pending",
  );

  if (existingRequest) {
    throw new ApiError(400, "Join request already pending");
  }

  team.joinRequests.push({
    student: userId,
    status: "pending",
  });

  await team.save();

  await Notification.create({
    recipient: team.leader,
    type: "team_invite",
    title: `New Join Request for ${team.name}`,
    message: `${req.user.name} requested to join your team`,
  });

  res.json(new ApiResponse(200, team, "Join request sent"));
});

const approveJoinRequest = asyncHandler(async (req, res) => {
  const { id, requestId } = req.params;

  const team = await Team.findById(id);
  if (!team || team.leader.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized");
  }

  const request = team.joinRequests.find((r) => r._id.toString() === requestId);
  if (!request) {
    throw new ApiError(404, "Request not found");
  }

  request.status = "approved";
  team.members.push({
    student: request.student,
    role: "member",
  });

  await team.save();

  await Notification.create({
    recipient: request.student,
    type: "team_invite",
    title: `Approved: ${team.name}`,
    message: `You've been added to ${team.name}`,
  });

  res.json(new ApiResponse(200, team, "Request approved"));
});

const addAnnouncement = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  const team = await Team.findByIdAndUpdate(
    id,
    {
      $push: {
        announcements: {
          content,
          createdAt: new Date(),
        },
      },
    },
    { new: true },
  );

  res.json(new ApiResponse(200, team, "Announcement added"));
});

module.exports = {
  getAllTeams,
  getTeamById,
  createTeam,
  joinTeam,
  approveJoinRequest,
  addAnnouncement,
};
