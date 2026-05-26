const Event = require("../models/Event");
const Registration = require("../models/Registration");
const XPTransaction = require("../models/XPTransaction");
const FeedEvent = require("../models/FeedEvent");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getAllEvents = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    category,
    startDate,
    endDate,
    xpRange,
  } = req.query;
  const skip = (page - 1) * limit;

  const filter = { isDeleted: false };

  if (category) {
    filter.category = category;
  }

  if (startDate || endDate) {
    filter.startDate = {};
    if (startDate) filter.startDate.$gte = new Date(startDate);
    if (endDate) filter.startDate.$lte = new Date(endDate);
  }

  if (xpRange) {
    const [min, max] = xpRange.split("-").map(Number);
    filter.xpReward = { $gte: min, $lte: max };
  }

  const total = await Event.countDocuments(filter);
  const events = await Event.find(filter)
    .populate("organizer", "name email avatar")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ startDate: 1 });

  res.json(
    new ApiResponse(
      200,
      {
        events,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Events fetched",
    ),
  );
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate(
    "organizer",
    "name email avatar",
  );

  if (!event || event.isDeleted) {
    throw new ApiError(404, "Event not found");
  }

  res.json(new ApiResponse(200, event, "Event fetched"));
});

const createEvent = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    venue,
    startDate,
    endDate,
    maxCapacity,
    xpReward,
  } = req.body;

  const event = await Event.create({
    title,
    description,
    category,
    organizer: req.user._id,
    venue,
    startDate,
    endDate,
    maxCapacity,
    xpReward,
  });

  res.json(new ApiResponse(201, event, "Event created"));
});

const registerForEvent = asyncHandler(async (req, res) => {
  const eventId = req.params.id;
  const userId = req.user._id;

  const event = await Event.findById(eventId);
  if (!event || event.isDeleted) {
    throw new ApiError(404, "Event not found");
  }

  if (event.registeredCount >= event.maxCapacity) {
    throw new ApiError(400, "Event is at full capacity");
  }

  const existing = await Registration.findOne({
    student: userId,
    event: eventId,
  });
  if (existing) {
    throw new ApiError(400, "Already registered for this event");
  }

  const registration = await Registration.create({
    student: userId,
    event: eventId,
  });

  await Event.findByIdAndUpdate(eventId, { $inc: { registeredCount: 1 } });

  await XPTransaction.create({
    student: userId,
    amount: event.xpReward,
    reason: "event_registration",
    referenceId: eventId,
    referenceModel: "Event",
  });

  await require("../models/User").findByIdAndUpdate(userId, {
    $inc: { totalXP: event.xpReward },
  });

  await FeedEvent.create({
    student: userId,
    type: "joined_event",
    content: `Registered for ${event.title}`,
    referenceId: eventId,
    referenceModel: "Event",
  });

  res.json(new ApiResponse(200, registration, "Registered for event"));
});

const cancelRegistration = asyncHandler(async (req, res) => {
  const eventId = req.params.id;
  const userId = req.user._id;

  const registration = await Registration.findOneAndUpdate(
    { student: userId, event: eventId },
    { status: "cancelled" },
  );

  if (!registration) {
    throw new ApiError(404, "Registration not found");
  }

  await Event.findByIdAndUpdate(eventId, { $inc: { registeredCount: -1 } });

  res.json(new ApiResponse(200, registration, "Registration cancelled"));
});

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  registerForEvent,
  cancelRegistration,
};
