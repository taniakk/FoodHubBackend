import Category from "../Models/category.js";
import Subcategory from "../Models/subcategory.js";

export async function AddSubcat(req, res) {
    const {subcategory} = req.body
    const {catId} = req.params
    try {
        const checkCat = await Category.findById(catId)
        if (!checkCat) {
             return res.status(404).json({
                Message: "Not Found",
                success: false,
                data : null
            })
        }
        const check = await Subcategory.findOne({subcategory})
        if(check){
            return res.status(400).json({
                Message: "Already Exists",
                success: false,
                data : null
            })
        }
        const saveSubcat = new Subcategory({
            subcategory,
            category:catId
        })
        await saveSubcat.save()
        return res.status(201).json({
            Message : "Added successfully",
            success : true,
            data : saveSubcat
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            success: false,
            data: null
        })
        
        
    }
    
}

export async function GetSubCat(req, res) {
    try {
        const check = await Subcategory.find()
        if(check.length == 0){
            return res.status(400).json({
                Message: "Subcategories not found",
                Success: false,
                Data: null
            })
        }
        return res.status(200).json({
            Message: "Subcategories Found",
            Success: true,
            Data: check
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            Success: false,
            Data: null
        })
        
        
    }
    
}

export async function DeleteSubcat(req, res) {
    const {id} = req.params
    console.log(id);
    try {
        const result = await Subcategory.findByIdAndDelete(id);
        return res.status(200).json({
            Message : "SubCategory Deleted Successfully",
            Success: true,
            Data: result
        });
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success: false,
            Data: null
        })
        
        
    }
    
    
}