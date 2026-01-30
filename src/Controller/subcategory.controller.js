import Subcategory from "../Models/subcategory.js";

export async function AddSubcat(req, res) {
    const {subcategory} = req.body
    try {

        const check = await Subcategory.findOne({subcategory})
        if(check){
            return res.status(400).json({
                Message: "Already Exists",
                success: false,
                data : null
            })
        }
        const saveSubcat = new Subcategory({
            subcategory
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