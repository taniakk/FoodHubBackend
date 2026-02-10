import mongoose from 'mongoose';
const {Schema} = mongoose
const paymentSchema = new Schema({
    orderId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Order'
    },
    paymentType : String,
    amount : Number,
    cardType : String
})

const Payment = mongoose.model('Payment', paymentSchema )

export default Payment