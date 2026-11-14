import { Router } from "express"
import { requireAuth } from "../middleware/auth.middleware.js"
import { conversationValidator } from "../validators/conversation.validator.js"
import { validate } from "../middleware/validate.middleware.js";
import { handleMessageController, getAllConversationsController, getConversationMessagesController } from "../controller/conversation.controller.js";
const router = Router();


/**
 * @POST
 * @route /conversations
 * @desc Handle User's message
 * @access Private
 * @body { message: String, conversation?:string } User's message to the conversation
 */
router.post("/", requireAuth, conversationValidator, validate, handleMessageController)



/**
 * @GET
 * @route /conversations
 * @desc Get all conversations for the authenticated user
 * @access Private
 */
router.get("/", requireAuth, getAllConversationsController)


/**
 * @GET
 * @route /conversations/messages/:id
 * @desc Get all messages for a specific conversation by conversation ID for the authenticated user
 * @access Private
 */
router.get("/messages/:id", requireAuth, getConversationMessagesController)


export default router;