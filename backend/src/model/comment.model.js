import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema({
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodItem",
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 500,
    },
}, { timestamps: true })

export const Comment = mongoose.model("Comment", commentSchema)
