import documentModel from "../models/document.model.js"


/**
 * @name createDocument
 * @param {Object} documentData - The data for the document to be created.
 * @returns {Promise<Object>} - The created document.
 * @description Creates a new document in the database.
 */
export async function createDocument(documentData) {
    const document = new documentModel(documentData);
    return await document.save();
}
