import express from "express"
import { verifyUser } from "../middlewares/auth.middleware.js"
import { getFoodPartnerById } from "../controllers/foodPartner.controllers.js"

const router = express.Router()

router.route("/food-partner/:id").get(verifyUser, getFoodPartnerById)

export default router