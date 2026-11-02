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

chunkSchema.searchIndex({
    name: "chunk_embedding_index",
    type: "vectorSearch",
    definition: {
        fields: [
            {
                type: "vector", path: "embedding", numDimension: 2048, similarity: "cosine"
            },
            {
                type: "filter", path: "organization"
            }
        ]
    }
})

chunkSchema.searchIndex({
    name: "chunk_text_index",
    definition: {
        mappings: {
            dynamic: false,
            fields: [
                {
                    type: "text", path: "content"
                }
            ]
        }
    }
})


const Chunk = mongoose.model("Chunk", chunkSchema);

export default Chunk;