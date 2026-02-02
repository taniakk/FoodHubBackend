import Cart from "../Models/cartModel.js";

export async function AddCart(req, res) {
const {userId, foodId, quantity} = req.body
try {
    const checkcart = await Cart.findOne({userId, foodId})
    if(checkcart){
        return res.status(400).json({
            Message : "Already in Cart",
            Success : false,
            Data : null
        })
    }
    const newcart = new Cart({
        userId,
        foodId,
        Quantity:quantity
    })
    await newcart.save()
    return res.status(201).json({
        Message : "Added to Cart",
        Success : true,
        Dta : newcart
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