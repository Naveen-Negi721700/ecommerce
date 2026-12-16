
import { Router } from "express";

import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
} from "../controllers/product.controller.js";

import { verifyJWT } from "../middleware/auth.middleware.js";
import { verifyAdmin } from "../middleware/admin.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = Router();

// Public routes
router.get("/", getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/:id", getProductById);

// Admin routes
router.post(
  "/",
  verifyJWT,
  verifyAdmin,
  upload.array("images", 5),
  createProduct
);

router.put(
  "/:id",
  verifyJWT,
  verifyAdmin,
  upload.array("images", 5),
  updateProduct
);

router.delete("/:id", verifyJWT, verifyAdmin, deleteProduct);

export default router;
