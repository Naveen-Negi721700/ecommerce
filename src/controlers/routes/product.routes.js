
import express from "express";

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import { verifyJWT } from "../middleware/auth.middleware.js";
import upload from "../middleware/multer.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);

// Admin routes
router.post(
  "/create",
  verifyJWT,
  upload.array("images", 10),
  createProduct
);

router.put("/:id", verifyJWT, updateProduct);
router.delete("/:id", verifyJWT, deleteProduct);

export default router;
