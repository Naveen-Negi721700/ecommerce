
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    throw new ApiError(401, "Please login first");


  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid user or account is inactive");
  }

  req.user = user;

  next();
});

export default verifyJWT;
