import mongoose from "mongoose";


const documentSchema = new mongoose.Schema({
    fileName: {
        type: String,
        required: true
    },
    key: {
        type: String,
        required: true
    },
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    }
}, { timestamps: true })

const Document = mongoose.model("Document", documentSchema);

export default Document;