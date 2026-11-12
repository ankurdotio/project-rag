import { CohereRerank } from "@langchain/cohere";
import { config } from "../../config/env.js"

const cohereRerank = new CohereRerank({
    apiKey: config.COHERE_API_KEY, // Default
    model: "rerank-v5.0-pro",
});



/**
 * @name rerankResults
 * @param {Array<Object>} results - The initial search results to be reranked.
 * @param {String} query - The search query string.
 * @param {Number} topK - The number of top results to return after reranking.
 * @returns {Promise<Array<Object>>} - The reranked results.
 * @description Reranks the given search results based on the relevance to the query using Cohere's rerank model.
 */
export async function rerankResults(results, query, topK) {
    const rerankedResults = await cohereRerank.rerank(results, query, {
        topN: topK
    });


    console.log(rerankedResults)

    return rerankedResults.map(result => {
        return {
            ...results[result.index],
            score: result.relevanceScore
        }
    });
}