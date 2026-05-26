const Certificate = require("../models/Certificate");
const User = require("../models/User");
const Registration = require("../models/Registration");
const StudentBadge = require("../models/StudentBadge");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getMyCertificates = asyncHandler(async (req, res) => {
  const certificates = await Certificate.find({ student: req.user._id }).sort({
    issuedDate: -1,
  });

  res.json(new ApiResponse(200, certificates, "Certificates fetched"));
});

const getCertificate = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id);

  if (!certificate) {
    throw new ApiError(404, "Certificate not found");
  }

  res.json(new ApiResponse(200, certificate, "Certificate fetched"));
});

module.exports = {
  getMyCertificates,
  getCertificate,
};
