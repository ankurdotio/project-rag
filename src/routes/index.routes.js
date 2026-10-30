import { Router } from "express";
import authRoutes from "./auth.routes.js";

const router = Router();
router.use("/auth", authRoutes);

/**
 * API routes mounted beneath /api/v1.
 */
export default router;
