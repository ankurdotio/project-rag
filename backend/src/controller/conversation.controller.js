import { config } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getRagQuery } from "../services/ai/agents/ragquery.agent.js";
import { getTitle } from "../services/ai/agents/title.agent.js";
import { getConversationByIdAndOrganization, createConversation, getAllConversationsByUser } from "../DAO/conversation.dao.js";
import { getMessagesByConversationAndOrganization, createHumanMessage, createAIMessage } from "../DAO/messages.dao.js";
import { getRagResultForOrganization } from "../DAO/chunk.dao.js"
import { HumanMessage, AIMessage } from "langchain";
import { getVector } from "../services/ai/embedding.js"
import { rerankResults } from "../services/ai/rerank.js"
import { Document } from "@langchain/core/documents";
import graph from "../services/ai/graph/main.graph.js"





/**
 * @function getConversationHistory
 * @param {Object} params
 * @param {String} params.conversationId
 * @param {String} params.organizationId
 * @param {Object} params.user
 * @param {String} params.userMessage
 * @description Get the Conversation history by conversationId (create one conversation if not exists)
 */
async function getConversationHistory({ conversationId, organizationId, user, userMessage }) {

    let conversation = await getConversationByIdAndOrganization(conversationId, organizationId);

    if (conversation) {
        return {
            conversation,
            history: await getMessagesByConversationAndOrganization(conversationId, organizationId)
        }
    }

    // ––––––––––––––––– generate title for the conversation ––––––––––––––––––––––––
    const title = await getTitle(userMessage);

    conversation = await createConversation(title, organizationId, user)

    return {
        conversation,
        history: []
    }

}

export const handleMessageController = asyncHandler(async (req, res) => {


    // ––––––––––––––––––––– set header for SSE –––––––––––––––––––––––––––––
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");


    const user = req.user
    const { message, conversation } = req.body


    const conversationData = await getConversationHistory({
        conversationId: conversation,
        organizationId: user.organization,
        user: user.id,
        userMessage: message
    });

    const userLatestMessage = await createHumanMessage({
        conversationId: conversationData.conversation._id,
        organizationId: user.organization,
        userId: user.id,
        content: message
    });

    const history = [ ...conversationData.history, userLatestMessage ].map(msg => {
        if (msg.role === "user") {
            return new HumanMessage(msg.content);
        }
        if (msg.role === "assistant") {
            return new AIMessage(msg.content);
        }
        return null; // in case the role is not recognized
    }).filter(msg => msg !== null);

    console.log(history)

    const ragQuery = await getRagQuery(history)
    const vector = await getVector(message);

    const hybridResult = await getRagResultForOrganization(user.organization, vector, ragQuery);

    // console.log(hybridResult)

    const rerankedResult = await rerankResults(hybridResult.map(doc => {
        return new Document({
            id: doc.documentId,
            pageContent: doc.content,
            metadata: {
                organization: doc.organization,
                documentId: doc.documentId,
                score: doc.score
            }
        })
    }), ragQuery, 4);

    history.pop()

    console.log(history)

    const userMessage = new HumanMessage(`
        <documents>
        ${rerankedResult.map(doc =>
        `<document id="${doc.id}" score="${doc.score}">
            ${doc.pageContent}
            </document>`
    ).join("\n")}
        </documents>

        <question>
        ${message}
        </question>
        `)


    console.log("Invoking graph with user message")

    const response = await graph.invoke({
        messages: [
            ...history,
            userMessage
        ],
        onToken: (token) => {
            res.write(`data: ${token}\n\n`);
        }
    })

    res.end()

    await createAIMessage({
        conversationId: conversationData.conversation._id,
        organizationId: user.organization,
        content: response.messages[ response.messages.length - 1 ].content
    })
})



export const getAllConversationsController = asyncHandler(async (req, res) => {

    const user = req.user;

    const conversations = await getAllConversationsByUser(user.id);

    sendSuccess(res, 200, "Conversations retrieved successfully", { conversations });

})


export const getConversationMessagesController = asyncHandler(async (req, res) => {

    const user = req.user;
    const conversationId = req.params.id;

    const messages = await getMessagesByConversationAndOrganization(conversationId, user.organization);

    sendSuccess(res, 200, "Messages retrieved successfully", {
        messages: messages.filter(msg =>
            msg.role === "user" ||
            msg.role === "assistant" && msg.content !== ""
        )
    });
})