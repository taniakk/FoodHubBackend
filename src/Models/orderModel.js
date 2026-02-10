import mongoose from "mongoose";
const {Schema} = mongoose
const orderSchema = new Schema({
    foodId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'food'
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    quantity : Number,
    price : Number,
    totalPrice : Number
    


})

const Order = mongoose.model('Order', orderSchema)

export default Order