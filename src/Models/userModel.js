import mongoose from 'mongoose';
const {Schema} = mongoose

const userSchema = new Schema({
    name: String,
    email: String,
    password: String,
    userType:{
        type:String,
        enum:['admin','user'],
        default:'user'
    },
    token:String

}, {timestamps:true})

const User = mongoose.model('User', userSchema)

export default User;