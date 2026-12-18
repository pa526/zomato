import express from "express"
import { getFoodPartner, getUser, loginFoodPartner, loginUser, logoutFoodPartner, logoutUser, registerFoodPartner, registerUser } from "../controllers/auth.controllers.js"
import { verifyFoodPartner, verifyUser } from "../middlewares/auth.middleware.js"

const router = express.Router()

//User
router.route("/user/register").post(registerUser)
router.route("/user/login").post(loginUser)
router.route("/user/logout").get(logoutUser)
router.route("/user").get(verifyUser ,getUser)

//Food Partner
router.route("/food-partner/register").post(registerFoodPartner)
router.route("/food-partner/login").post(loginFoodPartner)
router.route("/food-partner/logout").get(logoutFoodPartner)
router.route("/food-partner").get(verifyFoodPartner, getFoodPartner)

export default router