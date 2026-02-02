import mongoose from "mongoose";
const {Schema} = mongoose

const cartSchema = new Schema({
    cartId: String,
    userId : String,
    foodId : String,
    Quantity : Number
})
const Cart = mongoose.model('cart', cartSchema)

export default Cart