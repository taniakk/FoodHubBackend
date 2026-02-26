import Food from "../Models/foodModel.js";

export async function AddFood(req, res) {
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


export async function getFood(req, res) {
    try {
        const check = await Food.find()
        if(check.length == 0){
            return res.status(400).json({
                Message: "Foods aren't there",
                Success: false,
                Data: null
            })
        }
        return res.status(200).json({
            Message: "All Foods",
            success: true,
            data: check
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            Success: false,
            Data: null
        })
        
        
    }
    
}

export async function DeleteFood(req, res) {
    const {id} = req.params
    console.log(id);
    try {
        const result = await Food.findByIdAndDelete(id);
        return res.status(200).json({
            Message : "Food Deleted Successfully",
            Success: true,
            Data: result
        });
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success: false,
            Data: null
        })
        
        
    }
    
    
}

