import Conversation from "../models/conversation.model.js";


/**
 * @function getConversationByIdAndOrganization
 * @param {String} conversationId
 * @param {String} organizationId
 * @description Get the Conversation by conversationId and organizationId
 */
export async function getConversationByIdAndOrganization(conversationId, organizationId) {
    const conversation = await Conversation.findOne({ _id: conversationId, organization: organizationId });
    return conversation;
}


/**
 * @function createConversation
 * @param {String} title
 * @param {String} organizationId
 * @param {Object} user
 * @description Create a new Conversation with the given title, organizationId, and user
 */
export async function createConversation(title, organizationId, user) {
    const conversation = new Conversation({
        title,
        organization: organizationId,
        user
    });
    await conversation.save();
    return conversation;
}