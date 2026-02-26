 import { CreateToken } from "../middleware/token.js";
import User from "../Models/userModel.js";
import bcrypt from "bcryptjs";
export async function Register(req, res) {
    const { name, email, password } = req.body // data comes from frontend
    try {
        const check = await User.findOne({ email })
        if (check) {
            return res.status(400).json({
                Message: "Already Exists",
                success: false,
                data: null
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const userOption = new User({
            name: name,
            email,
            password: hashPassword,
            userType: email === process.env.adminEmail ? "admin" : "user"
        })
        await userOption.save()
        return res.status(201).json({
            Message: "Register Successfully",
            success: true,
            data: userOption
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

export async function getUser(req, res) {

    try {
        const check = await User.find()
        if (check.length == 0) {
            return res.status(400).json({
                Message: "Data is not there",
                success: false,
                data: null
            })
        }
        return res.status(200).json({
            Message: "All user",
            success: true,
            data: check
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

export async function Login(req, res) {
    const { email, password } = req.body
    try {
        const check = await User.findOne({ email })
        if (!check) {
            return res.status(404).json({
                Message: "Not Found",
                success: false,
                data: null
            })
        }

        const token = await  CreateToken(check)
        console.log( token);
        
         check.token = token
        await check.save()

        return  res.status(201).json({
            Message: "Login Successfully",
            success: true,
            data: {
                userType:check.userType,
                token
            }
        })



    } catch (error) {
        console.log(error);
        return res.status(500).json({
            Message: "INTERNAL SERVER ERROR",
            success: false,
            data: null
        })


    }

}

export async function Delete(req, res) {
    const {id} = req.params
    console.log(id);
    try {
        const result = await User.findByIdAndDelete(id);
        return res.status(200).json({
            Message : "User Deleted Successfully",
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