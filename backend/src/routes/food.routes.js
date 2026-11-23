import express from "express"
import { createFood } from "../controllers/food.controllers.js"
import { verifyFoodPartner } from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js"

const router = express.Router()

router.route("/create").post(verifyFoodPartner, upload.single("video"), createFood)

export default router