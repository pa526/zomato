import mongoose, {Schema} from "mongoose"

const likeSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodItem",
        required: true,
    },
}, {timestamps: true})

export const Like = mongoose.model("Like", likeSchema)