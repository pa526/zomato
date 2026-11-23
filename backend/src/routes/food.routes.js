import express from "express"
import { createFood, getFoodItems } from "../controllers/food.controllers.js"
import { verifyFoodPartner, verifyUser } from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js"

const router = express.Router()

router.route("/create").post(verifyFoodPartner, upload.single("video"), createFood)
router.route("/").get(verifyUser, getFoodItems)

export default router