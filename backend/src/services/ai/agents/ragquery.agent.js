import { ChatGroq } from "@langchain/groq"
import { createAgent, HumanMessage, AIMessage, ToolMessage } from "langchain"
import { config } from "../../../config/env.js"
import * as z from "zod"

const model = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: config.GROQ_API_KEY
})


/**
 * @name ragQueryAgent
 * @description Agent that will create a query for the RAG from the last 7(max) messages based on the conversation history. ensure these last 7 messages always start from the user's message not from the AI or tool message.
 */

const ragQueryAgent = createAgent({
    model,
    responseFormat: z.object({
        query: z.string().min(1).describe("The generated query for the RAG based on the last 7 messages")
    }),
    systemPrompt: `
    You are a RAG query generation agent. Generate a query based on the messages of the conversation history.
    Follow these guidelines:
    - Ensure the query accurately reflects the messages.
    - Avoid using generic or vague terms.
    `
})



/**
 * @function
 * @name getRagQuery
 * @param {Array<HumanMessage|AIMessage|ToolMessage>} conversationHistory - Full conversation history
 * @returns {Promise<string>} The generated query for the RAG based on the last 7 messages.
 */

export async function getRagQuery(conversationHistory) {


    if (conversationHistory.length === 1) {
        return conversationHistory[ 0 ] instanceof HumanMessage ? conversationHistory[ 0 ].text : "";
    }

    const last7Messages = conversationHistory.reverse()
        .filter(msg => ((msg instanceof HumanMessage) ||
            (msg instanceof AIMessage) || (msg instanceof ToolMessage)))
        .slice(0, 7).reverse()


    const response = await ragQueryAgent.invoke({
        messages: last7Messages
    })

    return response.structuredResponse.query

}