
import ApiError from "../utils/ApiError.js";

const verifyAdmin = (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, "Please login first"));
  }

  if (req.user.role !== "admin") {
    return next(
      new ApiError(403, "Access denied. Admin only.")
    );
  }

  next();
};

export default verifyAdmin;
