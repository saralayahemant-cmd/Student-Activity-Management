const express = require("express");
const {
  getMyCertificates,
  getCertificate,
} = require("../controllers/certificateController");
const { verifyJWT } = require("../middleware/auth");

const router = express.Router();

router.get("/me", verifyJWT, getMyCertificates);
router.get("/:id", getCertificate);

module.exports = router;
