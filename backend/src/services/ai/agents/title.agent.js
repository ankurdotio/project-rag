import { ChatGroq } from "@langchain/groq"
import { createAgent, HumanMessage } from "langchain"
import { config } from "../../../config/env.js"
import * as z from "zod"


const model = new ChatGroq({
    model: "qwen/qwen3.8-27b",
    apiKey: config.GROQ_API_KEY
})

/**
 * @name titleAgent
 * @description Generate a title on the basis of user's first message.
 */

const titleAgent = createAgent({
    model,
    responseFormat: z.object({
        title: z.string().min(1).describe("The generated title based on the user's first message")
    }),
    systemPrompt: `
    You are a title generation agent. Generate a concise and relevant title based on the user's first message.
    Follow these guidelines:
    - Keep the title concise, ideally under 6 words.
    - Ensure the title accurately reflects the content of the user's first message.
    - Avoid using generic or vague terms.
    `
})


/**
 * @function
 * @name getTitle
 * @param {string} firstMessage - The user's first message based on which the title will be generated.
 * @returns {Promise<string>} The generated title.
 */
export async function getTitle(firstMessage) {
    const response = await titleAgent.invoke({
        messages: [ new HumanMessage(firstMessage) ]
    })

    return response.structuredResponse.title
}