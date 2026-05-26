const express = require("express");
const { getPublicProfile } = require("../controllers/profileController");

const router = express.Router();

router.get("/:userId/public-profile", getPublicProfile);

module.exports = router;
