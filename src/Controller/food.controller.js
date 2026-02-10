import Food from "../Models/foodModel.js";

async function AddFood(req, res) {
    const {foodName, price, ingrediants, description, rating} = req.body

    try {
        const checkFood = await Food.findOne({foodName})
        if(checkFood){
            return res.status(400).json({
                Message : "Food Already Exists",
                Success : false,
                Data : null
            })
        }
        const newFood = new Food({
            foodName,
            price,
            ingrediants,
            description,
            rating
        })
        await newFood.save()
        return res.status(201).json({
            Message : "Food Added Successfully",
            Success : true,
            Data : newFood
        })
        
    } catch (error) {
        return res.status(500).Json({
            Message : "INTERNAL SERVER ERROR",
            Success : false,
            Data : null
        })
        
        
    }
    
}

export default AddFood;