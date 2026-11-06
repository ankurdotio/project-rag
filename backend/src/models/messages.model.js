import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    conversation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conversation",
        required: true,
    },
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true,
    },
    role: {
        type: String,
        enum: [ "user", "assistant" ],
        required: true
    },
    content: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

const Message = mongoose.model("Message", messageSchema);
messageSchema.index({ organization: 1, conversation: 1 });

export default Message;