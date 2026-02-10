import Food from "../Models/foodModel.js";
import Order from "../Models/orderModel.js";
import User from "../Models/userModel.js";

export default async function Addorder(req, res) {
    const {userId, foodId, quantity, price, totalPrice} = req.body
    
    try {
        const checkUser = await User.findById(userId)
        if(!checkUser){
            return res.status(404).json({
                Message : "User Not Found",
                Success : false,
                Data : null
            })
        }
             const checkFood = await Food.findById(foodId)
        if(!checkFood){
            return res.status(404).json({
                Message : "Food Not Found",
                Success : false,
                Data : null
            })
        } 
        const newOrder = new Order({
            userId,
            foodId,
            quantity,
            price,
            totalPrice
        })
        await newOrder.save()
        return res.status(201).json({
            Message : "Order Placed",
            Success : true,
            Data : newOrder
        })
          
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success : false,
            Data : null
        })
        

        
    }

}
export  async function GetOrder(req, res) {
    try {
        const checkOrder = await Order.find()
        if(checkOrder.length == 0){
            return res.status(400).json({
                Message : "Order Not Found",
                Success : false,
                Data : null
            })
        }
        return res.status(200).json({
            Message: "Order Found",
            Success : true,
            Data : checkOrder
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success : false,
            Data : null
        })
        
        
    }
}

