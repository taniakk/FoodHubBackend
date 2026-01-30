import mongoose from "mongoose";
const {Schema} = mongoose

const subCatSchema = new Schema({
    subcategory : String
})

const Subcategory = mongoose.model('Subcategory', subCatSchema)

export default Subcategory

