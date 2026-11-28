import mongoose from "mongoose";
import { FoodPartner } from "../model/foodpartner.model.js";

//Get all food items by an id
const getFoodPartnerById = async(req, res) => {
    try {
        const foodPartnerId = req.params.id;
        console.log(foodPartnerId)

        if(!foodPartnerId) {
            return res.status(404).json({success: false, message: "Food Partner Not Found"})
        }

        const foodPartner = await FoodPartner.aggregate([
            {
                $match: {
                    _id: new mongoose.Types.ObjectId(foodPartnerId)
                }
            },
            {
                $lookup: {
                    from: "fooditems",
                    localField: "_id",
                    foreignField: "foodPartner",
                    as: "foodItems"
                }
            },
            {
                $addFields: {
                    totalMeals: {
                        $size: "$foodItems"
                    }
                }
            },
            {
                $unwind: "$foodItems"
            },
            {
                $project: {
                    name: 1,
                    contact: 1,
                    email: 1,
                    address: 1,
                    totalMeals: 1,
                    video: "$foodItems.video"
                }
            }
        ])
        console.log(foodPartner)
        if(!foodPartner) {
            return res.status(404).json({success: false, message: "Food Partner Not Found"})
        }

        return res
        .status(200)
        .json({success: true, message: foodPartner})
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({success: false, message: error.message})
    }
}

export {getFoodPartnerById}