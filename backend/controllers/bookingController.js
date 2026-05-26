const Resource = require("../models/Resource");
const Booking = require("../models/Booking");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getAllResources = asyncHandler(async (req, res) => {
  const { type } = req.query;
  const filter = {};

  if (type) {
    filter.type = type;
  }

  const resources = await Resource.find(filter);

  res.json(new ApiResponse(200, resources, "Resources fetched"));
});

const getResourceById = asyncHandler(async (req, res) => {
  const resource = await Resource.findById(req.params.id);

  if (!resource) {
    throw new ApiError(404, "Resource not found");
  }

  res.json(new ApiResponse(200, resource, "Resource fetched"));
});

const createBooking = asyncHandler(async (req, res) => {
  const { resourceId, startTime, endTime, purpose } = req.body;
  const userId = req.user._id;

  const resource = await Resource.findById(resourceId);
  if (!resource) {
    throw new ApiError(404, "Resource not found");
  }

  const overlappingBooking = await Booking.findOne({
    resource: resourceId,
    status: { $in: ["pending", "approved"] },
    startTime: { $lt: new Date(endTime) },
    endTime: { $gt: new Date(startTime) },
  });

  if (overlappingBooking) {
    throw new ApiError(400, "Time slot not available");
  }

  const activeBookingsCount = await Booking.countDocuments({
    student: userId,
    status: { $in: ["pending", "approved"] },
  });

  if (activeBookingsCount >= 2) {
    throw new ApiError(400, "Maximum 2 active bookings allowed");
  }

  const booking = await Booking.create({
    student: userId,
    resource: resourceId,
    startTime: new Date(startTime),
    endTime: new Date(endTime),
    purpose,
    status: "pending",
  });

  res.json(new ApiResponse(201, booking, "Booking created"));
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ student: req.user._id })
    .populate("resource", "name type location")
    .sort({ startTime: -1 });

  res.json(new ApiResponse(200, bookings, "Bookings fetched"));
});

const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: "cancelled" },
    { new: true },
  );

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  res.json(new ApiResponse(200, booking, "Booking cancelled"));
});

module.exports = {
  getAllResources,
  getResourceById,
  createBooking,
  getMyBookings,
  cancelBooking,
};
