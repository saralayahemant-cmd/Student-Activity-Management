const express = require("express");
const {
  getLeaderboard,
  getUserBadges,
} = require("../controllers/leaderboardController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyJWT, getLeaderboard);

router.get(
  "/badges/me",
  verifyJWT,
  (req, res, next) => {
    req.params.userId = req.user._id;
    next();
  },
  getUserBadges,
);
router.get("/badges/:userId", getUserBadges);

module.exports = router;
