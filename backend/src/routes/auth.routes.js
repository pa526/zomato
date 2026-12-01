import express from "express"
import { getUser, loginFoodPartner, loginUser, logoutFoodPartner, logoutUser, registerFoodPartner, registerUser } from "../controllers/auth.controllers.js"
import { verifyUser } from "../middlewares/auth.middleware.js"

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

export default router