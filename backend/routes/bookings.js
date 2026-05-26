const express = require("express");
const {
  getAllResources,
  getResourceById,
  createBooking,
  getMyBookings,
  cancelBooking,
} = require("../controllers/bookingController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.get("/resources", getAllResources);
router.get("/resources/:id", getResourceById);
router.post("/bookings", verifyJWT, createBooking);
router.get("/bookings/me", verifyJWT, getMyBookings);
router.post("/bookings/:id/cancel", verifyJWT, cancelBooking);

module.exports = router;
