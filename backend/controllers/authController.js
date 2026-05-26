const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcryptjs = require("bcryptjs");
const { ApiError, ApiResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const generateToken = (id) => {
  return jwt.sign({ _id: id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

const register = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    role = "student",
    department,
    year,
  } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, "Email already exists");
  }

  const user = await User.create({
    name,
    email,
    passwordHash: password,
    role,
    department,
    year,
  });

  const token = generateToken(user._id);
  user.passwordHash = undefined;

  res.json(
    new ApiResponse(201, { user, token }, "User registered successfully"),
  );
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+passwordHash");
  console.log("USER:", user);

if (!user) {
  console.log("No user found");
  throw new ApiError(401, "Invalid credentials");
}

console.log("Entered Password:", password);
console.log("Stored Hash:", user.passwordHash);

const isMatch = await user.comparePassword(password);

console.log("Password Match:", isMatch);

if (!isMatch) {
  throw new ApiError(401, "Invalid credentials");
}

  const token = generateToken(user._id);
  user.passwordHash = undefined;

  res.json(new ApiResponse(200, { user, token }, "Login successful"));
});

const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json(new ApiResponse(200, user, "User fetched"));
});

module.exports = { register, login, getMe };
