import mongoose from "mongoose";
const {Schema} = mongoose

const cartSchema = new Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    foodId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Food'
    },
    quantity : Number,
    price : Number
    
})
const Cart = mongoose.model('cart', cartSchema)

export default Cart;