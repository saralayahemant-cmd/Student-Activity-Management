const User = require("../models/User");
const Registration = require("../models/Registration");
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

// Get all registrations
const getAllRegistrations = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, eventId } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.status = status;
  if (eventId) filter.event = eventId;

  const total = await Registration.countDocuments(filter);
  const registrations = await Registration.find(filter)
    .populate("student", "name email avatar department year")
    .populate("event", "title startDate endDate organizer")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  res.json(
    new ApiResponse(
      200,
      {
        registrations,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Registrations fetched",
    ),
  );
});

// Get registration statistics
const getRegistrationStats = asyncHandler(async (req, res) => {
  const totalRegistrations = await Registration.countDocuments();
  const registered = await Registration.countDocuments({
    status: "registered",
  });
  const attended = await Registration.countDocuments({ status: "attended" });
  const cancelled = await Registration.countDocuments({ status: "cancelled" });

  const registrationsByEvent = await Registration.aggregate([
    {
      $group: {
        _id: "$event",
        count: { $sum: 1 },
        statuses: {
          $push: "$status",
        },
      },
    },
    {
      $lookup: {
        from: "events",
        localField: "_id",
        foreignField: "_id",
        as: "eventDetails",
      },
    },
    {
      $unwind: "$eventDetails",
    },
    {
      $project: {
        _id: 1,
        eventTitle: "$eventDetails.title",
        count: 1,
        registered: {
          $size: {
            $filter: {
              input: "$statuses",
              as: "status",
              cond: { $eq: ["$$status", "registered"] },
            },
          },
        },
        attended: {
          $size: {
            $filter: {
              input: "$statuses",
              as: "status",
              cond: { $eq: ["$$status", "attended"] },
            },
          },
        },
        cancelled: {
          $size: {
            $filter: {
              input: "$statuses",
              as: "status",
              cond: { $eq: ["$$status", "cancelled"] },
            },
          },
        },
      },
    },
    { $sort: { count: -1 } },
  ]);

  res.json(
    new ApiResponse(
      200,
      {
        totalStats: {
          total: totalRegistrations,
          registered,
          attended,
          cancelled,
        },
        byEvent: registrationsByEvent,
      },
      "Registration statistics fetched",
    ),
  );
});

// Get all bookings
const getAllBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (status) filter.status = status;

  const total = await Booking.countDocuments(filter);
  const bookings = await Booking.find(filter)
    .populate("student", "name email avatar department year")
    .populate("resource", "name type")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  res.json(
    new ApiResponse(
      200,
      {
        bookings,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Bookings fetched",
    ),
  );
});

// Get booking statistics
const getBookingStats = asyncHandler(async (req, res) => {
  const totalBookings = await Booking.countDocuments();
  const pending = await Booking.countDocuments({ status: "pending" });
  const approved = await Booking.countDocuments({ status: "approved" });
  const rejected = await Booking.countDocuments({ status: "rejected" });
  const completed = await Booking.countDocuments({ status: "completed" });

  res.json(
    new ApiResponse(
      200,
      {
        total: totalBookings,
        pending,
        approved,
        rejected,
        completed,
      },
      "Booking statistics fetched",
    ),
  );
});

// Update booking status
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { bookingId } = req.params;
  const { status } = req.body;

  const validStatuses = [
    "pending",
    "approved",
    "rejected",
    "cancelled",
    "completed",
  ];
  if (!validStatuses.includes(status)) {
    throw new ApiError(400, "Invalid status");
  }

  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { status },
    { new: true },
  ).populate("student", "name email");

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  res.json(new ApiResponse(200, booking, "Booking status updated"));
});

// Get user requests summary
const getUserRequestsSummary = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const admins = await User.countDocuments({ role: "admin" });
  const organizers = await User.countDocuments({ role: "organizer" });
  const students = await User.countDocuments({ role: "student" });

  const pendingBookings = await Booking.countDocuments({ status: "pending" });
  const totalRegistrations = await Registration.countDocuments();

  res.json(
    new ApiResponse(
      200,
      {
        users: {
          total: totalUsers,
          admins,
          organizers,
          students,
        },
        requests: {
          pendingBookings,
          totalRegistrations,
        },
      },
      "User requests summary fetched",
    ),
  );
});

// Get all users
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, role } = req.query;
  const skip = (page - 1) * limit;

  const filter = {};
  if (role) filter.role = role;

  const total = await User.countDocuments(filter);
  const users = await User.find(filter)
    .select("-passwordHash")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  res.json(
    new ApiResponse(
      200,
      {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
      "Users fetched",
    ),
  );
});

// Update user role
const updateUserRole = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;

  const validRoles = ["admin", "organizer", "student"];
  if (!validRoles.includes(role)) {
    throw new ApiError(400, "Invalid role");
  }

  const user = await User.findByIdAndUpdate(userId, { role }, { new: true });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  res.json(new ApiResponse(200, user, "User role updated"));
});

module.exports = {
  getAllRegistrations,
  getRegistrationStats,
  getAllBookings,
  getBookingStats,
  updateBookingStatus,
  getUserRequestsSummary,
  getAllUsers,
  updateUserRole,
};
