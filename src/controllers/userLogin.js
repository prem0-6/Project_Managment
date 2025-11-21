import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { z } from "zod";
const LoginSchema = z.object({
    username:z.string().min(3).max(20),
    email:z.string().email(),
    password:z.string()
    .min(6)
    .regex(/[0-9]/,"Password must alteast contain one number")
    .regex(/[A-Z]/,"Password must atleast contain one uppercase letter")
    .regex(/[a-z]/,"must atleast contain one lowercase letter")
    .regex(/[^a-zA-Z0-9]/,"Password must not contain special characters")
});
const  userLogin = async(req,res)=>{
    try{
        const parseresult = LoginSchema.safeParse(req.body);
        if(!parseresult.success){
            return res.status(400).json({message:"Invalid Input"});
        }
        const {username,email,password} = parseresult.data;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User Not Found"});
        }
        const isPasswordMatched = await bcrypt.compare(password,user.password);
        if(!isPasswordMatched){
            return res.status(400).json({message:"Invalid Password"});
        }

        // 1. Generate Access Token (Short Lived: 15m)
        const accessToken = jwt.sign({id:user._id}, process.env.ACCESS_TOKEN_SECRET || "access_secret", {
            expiresIn:"15m"
        });

        // 2. Generate Refresh Token (Long Lived: 7d)
        const refreshToken = jwt.sign({id:user._id}, process.env.REFRESH_TOKEN_SECRET || "refresh_secret", {
            expiresIn:"7d"
        });

        // 3. Save Refresh Token to Database
        user.refreshtoken = refreshToken;
        await user.save();

        // 4. Send Both Cookies
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true, // only sends cookies if it is a https or else it doesnt send cookies
            sameSite: "strict",
            maxAge: 15 * 60 * 1000 // 15 minutes
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        return res.status(200).json({
            message:"User Logged In Successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    }catch(error){
        console.log("Error in UserLogin", error);
        res.status(500).json({message:"Internal Server Error"});
    }
}
export default userLogin;