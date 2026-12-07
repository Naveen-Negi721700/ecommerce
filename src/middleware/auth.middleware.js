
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
  }

  const decodedToken = jwt.verify(
    token,
    process.env.JWT_SECRET
  );

  const user = await User.findById(decodedToken.id).select(
    "-password"
  );

  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid user or account is inactive");
  }

  req.user = user;

  next();
});

export default verifyJWT;
