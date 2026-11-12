import chunkModel from "../models/chunk.model.js"
import { Types } from "mongoose"


/**
 * @name createChunks
 * @param {Array<Object>} chunkDataArray - An array of chunk data objects to be created.
 * @returns {Promise<Array<Object>>} - The created chunks.
 * @description Creates multiple chunks in the database.
 */
export async function createChunks(chunkDataArray) {
    return await chunkModel.insertMany(chunkDataArray);
}


/**
 * @name getRagResultForOrganization
 * @param {String} organizationId - The ID of the organization.
 * @param {Array<number>} vector - The embedding vector to search for.
 * @param {String} searchQuery - The search query string.
 * @returns {Promise<Array<Object>>} - The chunks matching the query.
 * @description Retrieves chunks for a specific organization based on the provided embedding vector.
 */
export async function getRagResultForOrganization(organizationId, vector, searchQuery) {

    console.log("Organization ID:", organizationId);
    console.log("Vector:", vector);
    console.log("Search Query:", searchQuery);

    const result = await chunkModel.aggregate([
        {
            $rankFusion: {
                input: {
                    pipelines: {
                        vector: [
                            {
                                $vectorSearch: {
                                    index: "chunk_embedding_index",
                                    path: "embedding",
                                    queryVector: vector,
                                    numCandidates: 200,
                                    limit: 40,
                                    filter: { organization: new Types.ObjectId(organizationId) }
                                }
                            }
                        ],
                        keyword: [
                            {
                                $search: {
                                    index: "chunk_text_index",
                                    compound: {
                                        must: [ { text: { query: searchQuery, path: "content" } } ],
                                        filter: [ {
                                            equals: { path: "organization", value: new Types.ObjectId(organizationId) }
                                        } ]
                                    }
                                }
                            },
                            {
                                $limit: 40
                            }
                        ]
                    }
                }
            }
        },
        { $limit: 30 },
        { $addFields: { score: { $meta: "score" } } },
        {
            '$project': {
                'content': 1,
                'organization': 1,
                'documentId': 1,
                'score': 1
            }
        }
    ])


    return result;
}
