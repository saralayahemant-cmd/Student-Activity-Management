const express = require("express");
const {
  getAllTeams,
  getTeamById,
  createTeam,
  joinTeam,
  approveJoinRequest,
  addAnnouncement,
} = require("../controllers/teamController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.get("/", getAllTeams);
router.get("/:id", getTeamById);
router.post("/", verifyJWT, createTeam);
router.post("/:id/join", verifyJWT, joinTeam);
router.post("/:id/approve-request/:requestId", verifyJWT, approveJoinRequest);
router.post("/:id/announcements", verifyJWT, addAnnouncement);

module.exports = router;
