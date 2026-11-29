
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            trim: true
        },

        role: {
            type: String,
            enum: ["customer", "provider"],
            default: "customer"
        }
    },
    { timestamps: true }
);

export default mongoose.model("User", userSchema);
