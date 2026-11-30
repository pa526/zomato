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
}, {timestamps: true})

export const FoodItem = mongoose.model("FoodItem", foodItemSchema)