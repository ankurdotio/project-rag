import { Router } from "express"
import { requireAuth } from "../middleware/auth.middleware.js"
import { conversationValidator } from "../validators/conversation.validator.js"
import { validate } from "../middleware/validate.middleware.js";
import { handleMessageController } from "../controller/conversation.controller.js";
const router = Router();


/**
 * @POST
 * @route /conversations
 * @desc Handle User's message
 * @access Private
 * @body { message: String, conversation?:string } User's message to the conversation
 */
router.post("/", requireAuth, conversationValidator, validate, handleMessageController)

export default router;