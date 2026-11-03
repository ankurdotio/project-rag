import chunkModel from "../models/chunk.model.js"


/**
 * @name createChunks
 * @param {Array<Object>} chunkDataArray - An array of chunk data objects to be created.
 * @returns {Promise<Array<Object>>} - The created chunks.
 * @description Creates multiple chunks in the database.
 */
export async function createChunks(chunkDataArray) {
    return await chunkModel.insertMany(chunkDataArray);
}
