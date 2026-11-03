import { } from "../DAO/chunk.dao.js"
import { } from "../DAO/document.dao.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { AppError } from "../utils/AppError.js"
import { extractTextFromPDF, splitTextIntoChunks } from "../utils/text.utils.js"
import { getEmbeddings } from "../services/ai/embedding.js"
import { uploadToS3 } from "../services/storage.service.js"
import { createDocument } from "../DAO/document.dao.js"
import { createChunks } from "../DAO/chunk.dao.js"



export const ingestDocument = asyncHandler(async (req, res) => {

    const files = req.files

    const extractedTexts = await Promise.all(files.map(file => extractTextFromPDF(file.buffer)));

    /**
     * extractedTexts = [
     *  "text from file 1",
     *  "text from file 2",
     *  .........
     * ]
     */

    const chunks = await Promise.all(extractedTexts.map(text => splitTextIntoChunks(text, 1000, 200)));

    /**
     * chunks = [
     * [chunk1, chunk2, chunk3, ........],
     * [chunk1, chunk2, chunk3, ........]
     * ]
     */

    const embeddings = await Promise.all(chunks.map(chunkArray => getEmbeddings(chunkArray)))

    /**
     * embeddings = [
     * [
     *  [ chunk1 embedding (numbers)],
     *  [ chunk2 embedding (numbers)],
     *  [ chunk3 embedding (numbers)],
     *  .........
     * ],
     * [
     *  [ chunk1 embedding (numbers)],
     *  [ chunk2 embedding (numbers)],
     *  [ chunk3 embedding (numbers)],
     *  .........
     * ]
     * ]
     */

    const s3Keys = await Promise.all(files.map(file => uploadToS3(file.buffer, file.mimetype)))

    const documents = await Promise.all(files.map((file, index) => createDocument({
        key: s3Keys[ index ],
        fileName: file.originalname,
        organization: req.organization.id
    })))

    const chunksArray = []

    documents.map((document, index) => {
        embeddings[ index ].map((embedding, chunkIndex) => {
            chunksArray.push({
                documentId: document._id,
                content: chunks[ index ][ chunkIndex ],
                embedding: embedding,
                organization: req.organization.id
            })
        })
    })

    await createChunks(chunksArray)

    res.status(201).json({
        message: "Document ingested successfully",
        documents: documents
    })
})