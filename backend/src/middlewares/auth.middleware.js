import { FoodPartner } from "../model/foodpartner.model.js"
import jwt from "jsonwebtoken"


const verifyFoodPartner = async(req, res, next) => {
    try {
        const token = req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "")

        if(!token) {
            return res.status(401).json({message: "Token not found"})
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        const foodPartner = await FoodPartner.findById(decodedToken)

        if(!foodPartner) {
            return res.status(401).json("Food partner does not exist")
        }

        req.foodPartner = foodPartner

        next()
    } catch(error) {
        return res.status(500).json(error.message)
    }
}

export {verifyFoodPartner}