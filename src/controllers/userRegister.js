import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { z } from "zod";
const RegisterSchema = z.object({
    username:z.string().min(3).max(20),
    email:z.string().email(),
    password:z.string()
    .min(6)
    .regex(/[0-9]/,"Password must alteast contain one number")
    .regex(/[A-Z]/,"Password must atleast contain one uppercase letter")
    .regex(/[a-z]/,"must atleast contain one lowercase letter")
    .regex(/[^a-zA-Z0-9]/,"Password must not contain special characters")
});
const userRegister = async(req,res)=>{
    try{
        const parseresult = RegisterSchema.safeParse(req.body);
        if(!parseresult.success){
            return res.status(400).json({message:"Invalid Input"});
        }
        const {username,email,password} = parseresult.data;
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:"User Already Exists"});
        }
        const hashedPassword = await bcrypt.hash(password,12);
        const newUser = await User.create({
            username,
            email,
            password:hashedPassword,
        });
        return res.status(201).json({message:"User Registered Successfully"});
    }catch(error){
        console.log("Error in UserRegister");
        res.status(500).json({message:"Internal Server Error"});
    }
}
export default userRegister;