import Cart from "../Models/cartModel.js";

export async function AddCart(req, res) {
const {userId, foodId, quantity, price} = req.body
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
        quantity,
        price
    })
    await newcart.save()
    return res.status(201).json({
        Message : "Added to Cart",
        Success : true,
        Data : newcart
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

export async function GetCart(req, res) {
    try {
        const checkCart = await Cart.find()
        if(checkCart.length == 0){
            return res.status(400).json({
                Message : "Cart Not Found",
                Success : false,
                Data : null
            })
        }
        return res.status(200).json({
            Message : "Cart Found",
            Success : true,
            Data : checkCart
        })
        
    } catch (error) {
        console.log(error);
        
        
    }
    
}