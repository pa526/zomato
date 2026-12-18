import { FoodPartner } from "../model/foodpartner.model.js";
import { Like } from "../model/likes.model.js";
import { User } from "../model/user.model.js";
import bcrypt from "bcrypt"


const registerUser = async(req, res) => {
    try {
        const {fullName, email, password} = req.body;

        if([fullName, email, password].some((field) => field?.trim() === "")) {
            return res.status(400).json({success: false, message: "Invalid user credentials"})
        }

        const existedUser = await User.findOne({email});

        if(existedUser) {
            return res.status(400).json({success: false, message: "User already exists"})
        }

        const newUser = await User.create({
            fullName,
            email,
            password
        })

        const createdUser = await User.findById(newUser._id).select("-password")

        if(!createdUser) {
            return res.status(400).json({success: false, message: "Some error occured during registering the user"})
        }

        const token = await createdUser.createToken();

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        if(!token) {
            return res.status(400).json({success: false, message: "token not found"})
        }

        return res
        .status(201)
        .cookie("userToken", token, options)
        .json(createdUser, {success: true, message: "User created successfully", token})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal Server Error"})
    }
}

const loginUser = async(req, res) => {
    try {   
        const {email, password} = req.body;
        

        if(!email) {
            return res.status(400).json({message: "Invalid user credentials"})
        }

        const user = await User.findOne({email})

        if(!user) {
            return res.status(400).json({success: false, message: "User not found"})
        }

        const isPassword = await user.comparePassword(password)
        
        if(!isPassword) {
            return res.status(400).json({success: false, message: "Password is incorrect"})
        }

        const token = await user.createToken()
        
        if(!token) {
            return res.status(400).json({success: false, message: "Invalid token"})
        }

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        return res
        .status(200)
        .cookie("userToken", token, options)
        .json({success: true, message: "User Logged in successfully", token})        
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({success: false, message: error.message})
    }
}

const logoutUser = async(req, res) => {
    try {
        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        res
        .status(200)
        .clearCookie("userToken", options)
        .json({success: true, message: "User logged out successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success: false, message: error.message})    
    }
}

const registerFoodPartner = async(req, res) => {
    try {
        console.log(req.body)
        const {name, email, password, contact, address} = req.body

        if([name, email, password, contact, address].some((field) => field?.trim() === "")) {
            return res.status(400).json({success: false, message: "Invalid User credentials"})
        }

        const existedUser = await FoodPartner.findOne({email})

        if(existedUser) {
            return res.status(400).json({success: false, message: "User Already Exists"})        
        }

        const foodPartner = await FoodPartner.create({
            name,
            email,
            password,
            contact, 
            address,
        })

        const newFoodPartner = await FoodPartner.findOne({email}).select("-password")

        if(!newFoodPartner) {
            return res.status(400).json({success: false, message: "Mistake while registering the food partner"})        
        }

        const token = await foodPartner.createToken();

        if(!token) {
            return res.status(400).json({success: false, message: "Invalid token"})
        }

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        return res
        .status(201)
        .cookie("foodPartnerToken", token, options)
        .json({success: true, message: "Food Partner registered successfully"})
    } catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: error.message})
    }
}

const loginFoodPartner = async(req, res) => {
    try {
        const {email, password} = req.body

        if(!email) {
            return res.status(400).json({success: false, message: "Email not found"})
        }

        const user = await FoodPartner.findOne({email})

        if(!user) {
            return res.status(404).json({success: false, message: "Incorrect Password or Email"})
        }

        const isPassword = user.comparePassword(password)

        if(!isPassword) {
            return res.status(400).json({success: false, message: "Email or Password is incorrect"})
        }

        const token = await user.createToken();

        if(!token) {
            return res.status(400).json({success: false, message: "Token Not Found"})
        }

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        return res
        .status(200)
        .cookie("foodPartnerToken", token, options)
        .json({success: true, message: "Food partner logged in successfully"})
    } catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: error.message})
    }
}

const logoutFoodPartner = async(req, res) => {
    try {
        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        }

        return res
        .status(200)
        .clearCookie("foodPartnerToken", options)
        .json({message: "User logged out successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}

const getUser = async(req, res) => {
    try {
        const likedItems = await Like.find({user: req.user._id})
        console.log(req.user)
        return res.status(200).json({success: true, likedItems})
    } catch (error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}

const getFoodPartner = async(req, res) => {
    return res.status(200).json({success: true})
}


export {registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner, getUser, getFoodPartner}
