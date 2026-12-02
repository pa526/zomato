import mongoose, {Schema} from "mongoose"

const saveSchema = new Schema({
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

export const Save = mongoose.model("Save", saveSchema)