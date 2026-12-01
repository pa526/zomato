import { FoodItem } from "../model/foodItem.model.js";
import { FoodPartner } from "../model/foodpartner.model.js";
import { Like } from "../model/likes.model.js";
import uploadFile from "../utils/imageKit.js"
import { v4 as uuidv4 } from "uuid";

const createFood = async(req, res) => {
    try {
        const {name, description} = req.body
        
        if(!name || !description) {
            return res.status(401).json({success: false, message: "Invalid user credentials"})
        }

        const video = req.file;
        console.log(video)

        if(!video) {
            return res.status(400).json({success: false, message: "Video not found"})
        }

        const uploadedVideo = await uploadFile(video.buffer, uuidv4())

        if(!uploadedVideo) {
            return res.status(401).json({success: false, message: "Some error occured while uploading"})
        }

        const foodItem = await FoodItem.create({
            name, 
            description,
            video: uploadedVideo?.url,
            foodPartner: req.foodPartner._id
        })

        return res
        .status(201)
        .json({success: true, message: "Food Item Created Successfully", food: foodItem})

    } catch(error) {
        console.log(error.message);
        return res.status(500).json({success: false, message: error.message})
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

const likeFoodItems = async(req, res) => {
    try {
        const {foodId} = req.body;
        
        const isAlreadyLiked = await Like.findOne({
            user: req.user._id,
            food: foodId,
        })

        if(isAlreadyLiked) {
            const deletedLike = await Like.deleteOne({
                user: req.user._id,
                food: foodId,
            })

            const likeCount = await FoodItem.findByIdAndUpdate(foodId, {
                $inc: {likeCount: -1},
            })

            return res.status(200).json({success: true, message: "Video unliked successfully"})
        }

        const likeVideo = await Like.create({
            user: req.user._id,
            food: foodId
        })

        await FoodItem.findByIdAndUpdate(foodId, {
            $inc: {likeCount: 1},
        })

        console.log(likeVideo)

        return res.status(201).json({success: true, message: "Video Liked successfully", likeVideo})

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({success: false, message: error.message})
    }
}


export {createFood, getFoodItems, likeFoodItems}