const express = require("express");
const {
  getAllRegistrations,
  getRegistrationStats,
  getAllBookings,
  getBookingStats,
  updateBookingStatus,
  getUserRequestsSummary,
  getAllUsers,
  updateUserRole,
} = require("../controllers/adminController");
const { verifyJWT, authorize } = require("../middleware/auth");

const router = express.Router();

// All admin routes require authentication and admin/organizer role
router.use(verifyJWT);
router.use(authorize("admin", "organizer"));

// Registration routes
router.get("/registrations", getAllRegistrations);
router.get("/registrations/stats", getRegistrationStats);

// Booking routes
router.get("/bookings", getAllBookings);
router.get("/bookings/stats", getBookingStats);
router.patch("/bookings/:bookingId/status", updateBookingStatus);

// Summary and stats
router.get("/requests-summary", getUserRequestsSummary);

// User management (admin only)
router.get("/users", authorize("admin"), getAllUsers);
router.patch("/users/:userId/role", authorize("admin"), updateUserRole);

module.exports = router;
