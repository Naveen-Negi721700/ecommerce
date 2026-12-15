import express from "express";

import {
  getDocumentation,
  getApiInfo,
} from "../controllers/documentation.controller.js";

const router = express.Router();

// Get complete API documentation
router.get("/", getDocumentation);

// Get API information
router.get("/info", getApiInfo);

export default router;