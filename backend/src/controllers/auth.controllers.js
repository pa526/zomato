import { User } from "../model/user.model.js";
import bcrypt from "bcrypt"


const registerUser = async(req, res) => {
    try {
        const {fullName, email, password} = req.body;

        if([fullName, email, password].some((field) => field?.trim() === "")) {
            return res.status(400).json({message: "Invalid user credentials"})
        }

        const existedUser = await User.findOne({email});

        if(existedUser) {
            return res.status(400).json({message: "User already exists"})
        }

        const newUser = await User.create({
            fullName: fullName.toLowerCase(), 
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
        .json(createdUser, token, {message: "User created successfully"})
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

export {registerUser, loginUser}