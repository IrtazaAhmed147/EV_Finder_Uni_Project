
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
        },
        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point"
            },
            coordinates: {
                type: [Number],
                default: [0, 0]
            }
        }
    },
    { timestamps: true }
);

userSchema.index({ location: "2dsphere" });
export default mongoose.model("User", userSchema);
