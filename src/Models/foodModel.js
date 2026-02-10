import mongoose from 'mongoose';
const {Schema} = mongoose;
const foodSchema = new Schema({
    foodName : String,
    price : Number,
    ingrediants : String,
    description : String,
    rating :  Number
})

const Food = mongoose.model('food', foodSchema)

export default Food;