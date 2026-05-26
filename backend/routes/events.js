const express = require("express");
const {
  getAllEvents,
  getEventById,
  createEvent,
  registerForEvent,
  cancelRegistration,
} = require("../controllers/eventController");
const { verifyJWT, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/", verifyJWT, authorize("organizer", "admin"), createEvent);
router.post("/:id/register", verifyJWT, registerForEvent);
router.post("/:id/cancel-registration", verifyJWT, cancelRegistration);

module.exports = router;
