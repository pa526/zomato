import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const foodPartnerSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    contact: {
        type: Number,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true
    }
})

foodPartnerSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next;

    this.password = await bcrypt.hash(this.password, 10)
})

foodPartnerSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password)
}

foodPartnerSchema.methods.createToken = async function() {
    return jwt.sign(
        {
            _id: this._id,
        }, 
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRY
        }
    )
}

export const FoodPartner = mongoose.model("FoodPartner", foodPartnerSchema)