import mongoose from "mongoose";
import bcrypt from "bcryptjs";



const organizationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    address: {
        state: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },
        city: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },
        street: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },
        zip: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 20,
        }
    },
    gst: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
    },
    refreshToken: {
        type: String,
        required: false,
        default: null,
        select: false,
    }
}, { timestamps: true })


organizationSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }

    if (this.isModified("refreshToken")) {
        this.refreshToken = await bcrypt.hash(this.refreshToken, 10);
    }
    next();
})

organizationSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

organizationSchema.methods.compareRefreshToken = async function (refreshToken) {
    return await bcrypt.compare(refreshToken, this.refreshToken);
};

export default mongoose.model("Organization", organizationSchema);

