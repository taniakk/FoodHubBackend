import Category from "../Models/category.js";

export async function AddCategory(req, res) {
    const {category} = req.body
    try {
        const check = await Category.findOne({category})
        if(check){
            return res.status(400).json({
                Message: "Already Exists",
                success: false,
                data: null
            })
        }
        const saveCat = new Category({
            category
        })
        await saveCat.save()
        return res.status(201).json({
            Message: "Category added successfully",
            success: true,
            data: saveCat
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


export async function getCategory(req, res) {
    try {
        const check = await Category.find()
        if(check.length == 0){
            return res.status(400).json({
                Message: "Category isn't there",
                Success: false,
                Data: null
            })
        }
        return res.status(200).json({
            Message: "All Categories",
            success: true,
            data: check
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


export async function DeleteCat(req, res) {
    const {id} = req.params
    console.log(id);
    try {
        const result = await Category.findByIdAndDelete(id);
        return res.status(200).json({
            Message : "Category Deleted Successfully",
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