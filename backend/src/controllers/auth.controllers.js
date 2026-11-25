import { FoodPartner } from "../model/foodpartner.model.js";
import { User } from "../model/user.model.js";
import bcrypt from "bcrypt"


const registerUser = async(req, res) => {
    try {
        const {fullName, email, password} = req.body;
        console.log(fullName)
        console.log(email)
        console.log(password)

        if([fullName, email, password].some((field) => field?.trim() === "")) {
            return res.status(400).json({message: "Invalid user credentials"})
        }

        const existedUser = await User.findOne({email});

        if(existedUser) {
            return res.status(400).json({message: "User already exists"})
        }

        const newUser = await User.create({
            fullName,
            email,
            password
        })

        const createdUser = await User.findById(newUser._id).select("-password")

        if(!createdUser) {
            return res.status(400).json({message: "Some error occured during registering the user"})
        }

        const token = await createdUser.createToken();

        const options = {
            httpOnly: true, 
            secure: true
        }

        if(!token) {
            return res.status(400).json({message: "token not found"})
        }

        return res
        .status(201)
        .cookie("token", token, options)
        .json(createdUser, {message: "User created successfully", token})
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
            return res.status(400).json({message: "User not found"})
        }

        const isPassword = await user.comparePassword(password)
        
        if(!isPassword) {
            return res.status(400).json({message: "Invalid email or password"})
        }

        const token = await user.createToken()

        if(!token) {
            return res.status(400).json({message: "Invalid token"})
        }

        const options = {
            httpOnly: true,
            secure: true
        }

        return res
        .status(200)
        .cookie("token", token, options)
        .json(token, {message: "User Logged in successfully"})        
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

const logoutUser = async(req, res) => {
    try {
        const options = {
            httpOnly: true,
            secure: true
        }

        res
        .status(200)
        .clearCookie("token", options)
        .json({message: "User logged out successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}

const registerFoodPartner = async(req, res) => {
    try {
        const {name, email, password, contact, address} = req.body

        if(!name || !email) {
            return res.status(400).json("Name or Email is Invalid")
        }

        const existedUser = await FoodPartner.findOne({email})

        if(existedUser) {
            return res.status(400).json("User already exist")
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
            return res.status(404).json({message: "Error while registering the food partner."})
        }

        const token = await foodPartner.createToken();

        if(!token) {
            return res.status(400).json({message: "Token not found"})
        }

        const options = {
            httpOnly: true,
            secure: true,
        }

        return res
        .status(201)
        .cookie("token", token, options)
        .json(newFoodPartner, {message: "food partner registered successfully"})
    } catch(error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}

const loginFoodPartner = async(req, res) => {
    try {
        const {email, password} = req.body

        if(!email) {
            return res.status(400).json("Name is Invalid")
        }

        const user = await FoodPartner.findOne({email})

        if(!user) {
            return res.status(400).json("User does not exist")
        }

        const isPassword = user.comparePassword(password)

        if(!isPassword) {
            return res.status(400).json({message: "Invalid password"})
        }

        const token = await user.createToken();

        if(!token) {
            return res.status(400).json({message: "Token not found"})
        }

        const options = {
            httpOnly: true,
            secure: true,
        }

        return res
        .status(200)
        .cookie("token", token, options)
        .json(token, {message: "food partner logged in successfully"})
    } catch(error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}

const logoutFoodPartner = async(req, res) => {
    try {
        const options = {
            httpOnly: true,
            secure: true,
        }

        return res
        .status(200)
        .clearCookie("token", options)
        .json({message: "User logged out successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json("Internal Server Error")
    }
}



export {registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner}