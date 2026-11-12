import { CohereEmbeddings } from "@langchain/cohere"
import { config } from "../../config/env.js"

const embedding = new CohereEmbeddings({
    model: "embed-v5.0-fast",
    apiKey: config.COHERE_API_KEY,
})



/**
 * @name GetEmbeddings
 * @description returns the embeddings of array of string
 * @param [string] - Array of String
 * @returns Promise<Array<number[]>>
 */

export async function getEmbeddings(texts) {
    return embedding.embedDocuments(texts);
}


/**
 * @name getVector
 * @description returns the embedding of a single string
 * @param {string} - Input string
 * @returns Promise<number[]>
 */
export async function getVector(text) {
    return embedding.embedQuery(text);
}