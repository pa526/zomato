import express from "express"
import { addComment, createFood, getAllSaveFood, getComments, getFoodItems, likeFoodItems, saveFood } from "../controllers/food.controllers.js"
import { verifyFoodPartner, verifyUser } from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js"

const router = express.Router()

router.route("/create").post(verifyFoodPartner, upload.single("video"), createFood)
router.route("/").get(verifyUser, getFoodItems)
router.route("/like").post(verifyUser, likeFoodItems)
router.route("/save").post(verifyUser, saveFood)
router.route("/get").get(verifyUser, getAllSaveFood)
router.route("/:foodId/comments").get(verifyUser, getComments)
router.route("/comment").post(verifyUser, addComment)

export default router
