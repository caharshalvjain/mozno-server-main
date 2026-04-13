import express from "express";
import { getPublicSettings, getSettings, updateSettings } from "../controllers/settings.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Public endpoint used by main frontend:
// GET /api/settings/public
router.get("/public", getPublicSettings);

// Admin endpoints
router.get("/", authenticateAdmin, getSettings);
router.put("/", authenticateAdmin, updateSettings);

export default router;

