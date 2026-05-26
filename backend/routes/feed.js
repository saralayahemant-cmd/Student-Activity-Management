const express = require("express");
const {
  getFeed,
  likeFeedEvent,
  getSuggestedStudents,
} = require("../controllers/feedController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.get("/", getFeed);
router.post("/:id/like", verifyJWT, likeFeedEvent);
router.get("/suggested-students", getSuggestedStudents);

module.exports = router;
