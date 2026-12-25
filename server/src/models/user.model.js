
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [50, "Name cannot exceed 50 characters"]
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "Please enter a valid email"
        ]
    },

    phone: {
        type: String,
        required: true,
        match: [
            /^[6-9]\d{9}$/,
            "Please enter a valid Indian phone number"
        ]
    },

    passwordHash: {
        type: String,
        required: true,
        select: false
    },

    role: {
        type: String,
        enum: ["seller", "user"],
        default: "user"
    },

    refreshToken: {
        type: String,
        select: false
    },

    address: {
        street: { type: String, trim: true },
        city: { type: String, trim: true },
        state: { type: String, trim: true },
        pincode: {
            type: String,
            match: [/^[1-9]\d{5}$/, "Please enter a valid pincode"]
        }
    },

    avatar: {
        url: { type: String, default: "" },
        fileId: { type: String, default: "" }
    },

}, { timestamps: true });

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
