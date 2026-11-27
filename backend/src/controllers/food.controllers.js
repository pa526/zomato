import { FoodItem } from "../model/foodItem.model.js";
import { FoodPartner } from "../model/foodpartner.model.js";
import uploadFile from "../utils/imageKit.js"
import { v4 as uuidv4 } from "uuid";

const createFood = async(req, res) => {
    try {
        const {name, description} = req.body
        
        if(!name || !description) {
            return res.status(401).json({message: "Invalid user credentials"})
        }

        const video = req.file;

        if(!video) {
            return res.status(400).json("Video not found")
        }

        const uploadedVideo = await uploadFile(video.buffer, uuidv4())

        if(!uploadedVideo) {
            return res.status(401).json({message: "Some error occured while uploading"})
        }

        const foodItem = await FoodItem.create({
            name, 
            description,
            video: uploadedVideo?.url,
            foodPartner: req.foodPartner._id
        })

        return res
        .status(201)
        .json({message: "Food Item Created Successfully", food: foodItem})

    } catch(error) {
        return res.status(500).json(error.message)
    }
}

const getFoodItems = async(req, res) => {
    try {
        const foodItems = await FoodItem.find({})

        res
        .status(200)
        .json({
            success: true,
            message: "Food items fetched successfully",
            foodItems
        })
    } catch(error) {
        return res.status(500).json({success: false, message: error.message})
    }
}


export {createFood, getFoodItems}