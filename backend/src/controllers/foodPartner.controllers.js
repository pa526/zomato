import { FoodPartner } from "../model/foodpartner.model.js";

//Get all food items by an id
const getFoodPartnerById = async(req, res) => {
    try {
        const foodPartnerId = req.params.id;
        console.log(foodPartnerId)

        if(!foodPartnerId) {
            return res.status(404).json({success: false, message: "Food Partner Not Found"})
        }

        const foodPartner = await FoodPartner.findById(foodPartnerId).select("-password");
        console.log(foodPartner)
        if(!foodPartner) {
            return res.status(404).json({success: false, message: "Food Partner Not Found"})
        }

        return res
        .status(200)
        .json({success: true, message: foodPartner})
    } catch (error) {
        return res.status(500).json({success: false, message: error.message})
    }
}

export {getFoodPartnerById}