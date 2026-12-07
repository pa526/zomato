import { FoodPartner } from "../model/foodpartner.model.js"
import jwt from "jsonwebtoken"
import { User } from "../model/user.model.js"


const verifyFoodPartner = async(req, res, next) => {
    try {
        const token = req.cookies?.foodPartnerToken || req.header("Authorization")?.replace("Bearer ", "")
        console.log(token);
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
        console.log(error.message)
        return res.status(500).json(error.message)
    }
}

const verifyUser = async(req, res, next) => {
    try {
        const token = req.cookies?.userToken || req.header("Authorization")?.replace("Bearer ", "")
        //console.log(token);

        if(!token) {
            return res.status(401).json({message: "Token not found"})
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decodedToken)

       // console.log(user)

        if(!user) {
            return res.status(401).json("User not found")
        }

        req.user = user

        next()
    } catch(error) {
        console.log(error.message)
        return res.status(500).json(error.message)
    }
}

export {verifyFoodPartner, verifyUser}