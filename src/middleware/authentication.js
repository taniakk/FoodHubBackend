import User from "../Models/userModel.js";
import { Verify } from "./token.js";

export async function CheckAuth(req, res, next) {
    const authHeader = req.headers['authorization'];

    const token = authHeader.split(' ')[1];

    try {

        const check = Verify(token)
        if (!check) {
            return res.status(401).json({
                Message: "UnAuthorized",
                success: false,
                data: null
            })
        }

        req.user = check
        const { id } = req.user
        const authData = await User.findById(id)
        if (!authData) {
            return res.status(401).json({
                Message: "UnAuthorized",
                success: false,
                data: null
            })
        }
        next()


    } catch (error) {
        console.log(error);
        return res.status(401).json({
            Message: "UnAuthorized",
            success: false,
            data: null
        })

    }
}