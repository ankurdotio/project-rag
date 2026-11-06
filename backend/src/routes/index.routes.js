import { Router } from "express";
import authRoutes from "./auth.routes.js";
import documentRoutes from "./document.routes.js";
import conversationRoutes from "./conversation.routes.js";



const router = Router();
router.use("/auth", authRoutes);
router.use("/documents", documentRoutes);
router.use("/conversations", conversationRoutes);

/**
 * API routes mounted beneath /api/v1.
 */
export default router;