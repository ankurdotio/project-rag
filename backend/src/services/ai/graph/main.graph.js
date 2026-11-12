import { StateGraph, START, END } from "@langchain/langgraph"
import * as z from 'zod'
import { createAgent } from "langchain"
import { ChatOpenAI } from "@langchain/openai"
import { config } from "../../../config/env.js"

const model = new ChatOpenAI({
    // @langchain/cohere only calls Cohere's /v1/chat; newer models (e.g. command-a-plus-05-2026) are v2-only
    model: "command-a-plus-05-2026",
    apiKey: config.COHERE_API_KEY,
    configuration: {
        baseURL: "https://api.cohere.ai/compatibility/v1"
    }
})

const agent = createAgent({
    model,
    systemPrompt: `
    Your name is Aurea.
    You answer user's questions accurately and helpfully.
    for additional context/information you also get the <documents>[system will provide this content] relevant to the user's query.
    `
})


// –––––––––––––––––––––––––––– State of the Graph –––––––––––––––––––––––––
const state = z.object({
    messages: z.array(z.any()),
    onToken: z.function({
        input: [ z.string() ],
    })
})

// –––––––––––––––––––––––––––– LLM Node –––––––––––––––––––––––––
const llmNode = async (state, config) => {

    console.log(state)

    const messages = state.messages

    const stream = await agent.stream({
        messages
    }, { streamMode: "messages" })


    let aiMessage = null
    for await (const [ token ] of stream) {
        console.log(token.text)

        state.onToken(token.text)
        if (aiMessage === null) {
            aiMessage = token
        } else {
            aiMessage = aiMessage.concat(token)
        }
    }

    return {
        messages: [
            ...state.messages,
            aiMessage
        ]
    }

}


const graph = new StateGraph(state)
    .addNode("llmNode", llmNode)
    .addEdge(START, "llmNode")
    .addEdge("llmNode", END)
    .compile()

export default graph

