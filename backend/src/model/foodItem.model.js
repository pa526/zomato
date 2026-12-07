import mongoose, {Schema} from "mongoose";

const foodItemSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    video: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodPartner"
    },
    likeCount: {
        type: Number,
        default: 0,
    },
    saveCount: {
        type: Number,
        default: 0,
    },
    commentCount: {
        type: Number,
        default: 0,
    }
}, {timestamps: true})

export const FoodItem = mongoose.model("FoodItem", foodItemSchema)
