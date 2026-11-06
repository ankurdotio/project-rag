import { body } from "express-validator"



/**
 * @name conversationValidator
 * @desc Validate conversation message input and conversation ID if provided
 */

export const conversationValidator = [
    body("message")
        .notEmpty()
        .withMessage("Message is required"),
    body("conversation")
        .optional()
        .isString()
        .withMessage("Conversation ID must be a string")
]