import { FoodItem } from "../model/foodItem.model.js";
import { FoodPartner } from "../model/foodpartner.model.js";
import { Like } from "../model/likes.model.js";
import { Save } from "../model/save.model.js";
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


        return res.status(201).json({success: true, message: "Video Liked successfully", likeVideo})

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({success: false, message: error.message})
    }
}

const saveFood = async(req, res) => {
    try {
        const {foodId} = req.body;
        
        const isAlreadySaved = await Save.findOne({
            user: req.user._id,
            food: foodId,
        })

        if(isAlreadySaved) {
            const deletedSave = await Save.deleteOne({
                user: req.user._id,
                food: foodId,
            })

            const saveCount = await FoodItem.findByIdAndUpdate(foodId, {
                $inc: {saveCount: -1},
            })

            return res.status(200).json({success: true, message: "Video unsaved successfully"})
        }

        const saveVideo = await Save.create({
            user: req.user._id,
            food: foodId
        })

        const saveCount = await FoodItem.findByIdAndUpdate(foodId, {
            $inc: {saveCount: 1},
        })

        console.log(saveVideo)

        return res.status(201).json({success: true, message: "Video Saved successfully", saveVideo})

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({success: false, message: error.message})
    }
}

const getAllSaveFood = async(req, res) => {
    const saveFood = await Save.find({user: req.user._id}).populate("food")

    return res.status(200).json({success: true, message: "Saved Food Items successfully", saveFood})
}

export {createFood, getFoodItems, likeFoodItems, saveFood, getAllSaveFood}