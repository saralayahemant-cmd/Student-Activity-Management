const express = require("express");
const {
  checkIn,
  getMyMoods,
  getMoodTimeline,
} = require("../controllers/moodController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyJWT, checkIn);
router.get("/me", verifyJWT, getMyMoods);
router.get("/timeline", verifyJWT, getMoodTimeline);

module.exports = router;
