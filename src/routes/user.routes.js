import { Router } from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateProfile,
} from "../controllers/user.controller.js";

import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

// ===============================
// Public Routes
// ===============================
router.post("/login", loginUser);

// Protected routes
router.post("/logout", verifyJWT, logoutUser);
router.get("/me", verifyJWT, getCurrentUser);
router.put("/update-profile", verifyJWT, updateProfile);

// Register new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);


// ===============================
// Protected Routes
// ===============================

// Logout user
router.post("/logout", verifyJWT, logoutUser);

// Get logged-in user details
router.get("/me", verifyJWT, getCurrentUser);

// Update user profile
router.put("/update-profile", verifyJWT, updateProfile);


export default router;

