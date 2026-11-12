import Messages from "../models/messages.model.js";

/**
 * @function getMessagesByConversationAndOrganization
 * @param {String} conversationId
 * @param {String} organizationId
 * @description Get the Messages by conversationId and organizationId
 */
export async function getMessagesByConversationAndOrganization(conversationId, organizationId) {
    const messages = await Messages.find({ conversation: conversationId, organization: organizationId });


    console.log(messages) 
    
    return messages;
}


/**
 * @function createHumanMessage
 * @param {Object} params
 * @param {String} params.conversationId
 * @param {String} params.organizationId
 * @param {String} params.userId
 * @param {String} params.content
 * @description Create a new human message for the given conversation and organization
 */
export async function createHumanMessage({ conversationId, organizationId, userId, content }) {
    const message = new Messages({
        conversation: conversationId,
        organization: organizationId,
        user: userId,
        content: content,
        role: "user"
    });
    await message.save();
    return message;
}


/**
 * @function createAIMessage
 * @param {Object} params
 * @param {String} params.conversationId
 * @param {String} params.organizationId
 * @param {String} params.content
 * @description Create a new AI message for the given conversation and organization
 */
export async function createAIMessage({ conversationId, organizationId, content }) {
    const message = new Messages({
        conversation: conversationId,
        organization: organizationId,
        content: content,
        role: "assistant"
    });
    await message.save();
    return message;
}
