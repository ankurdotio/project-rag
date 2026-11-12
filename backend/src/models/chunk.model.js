import mongoose from "mongoose";


const chunkSchema = new mongoose.Schema({
    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true
    },
    content: {
        type: String,
        required: true
    },
    embedding: {
        type: [ Number ],
        required: true
    },
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    }
})


export const indexes = [
    {
        name: "chunk_embedding_index",
        type: "vectorSearch",
        definition: {
            fields: [
                {
                    type: "vector", path: "embedding", numDimensions: 2048, similarity: "cosine"
                },
                {
                    type: "filter", path: "organization"
                }
            ]
        }
    },
    {
        name: "chunk_text_index",
        definition: {
            mappings: {
                dynamic: false,
                fields: {
                    content: {
                        type: "string"
                    },
                    organization: {
                        type: "objectId"
                    }
                }
            }
        }
    }
]


const Chunk = mongoose.model("Chunk", chunkSchema);

export default Chunk;