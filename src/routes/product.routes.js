
import express from "express";

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import { verifyJWT } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";
import upload from "../middleware/multer.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);

// Admin routes
router.post(
  "/create",
  verifyJWT,
  isAdmin,
  upload.array("images", 10),
  createProduct
);

router.put(
  "/update/:id",
  verifyJWT,
  isAdmin,
  updateProduct
);

router.delete(
  "/delete/:id",
  verifyJWT,
  isAdmin,
  deleteProduct
);

export default router;
