import mongoose from "mongoose";


const conversationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },
    title: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

conversationSchema.index({ organization: 1, user: 1 });

const Conversation = mongoose.model("Conversation", conversationSchema);

export default Conversation;