import mongoose from "mongoose";
const {Schema} = mongoose

const subCatSchema = new Schema({
    category : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    subcategory : String
})

const Subcategory = mongoose.model('Subcategory', subCatSchema)

export default Subcategory

