import userModel from "../models/user.model.js";
import {sendEmail} from "../services/mail.service.js";

export async function registerUser(req,res){
    const {username,email,password}=req.body

    const userAlreadyExists=await userModel.findOne({
        $or:[{username},{email}]
    })
    if(userAlreadyExists){
        return res.status(400).json({
            message:"User with this Username or Email already exists",
            success:false,
            err:"User already exists"
        })
    }

    const newUser=await userModel.create({
        username,
        email,
        password
    })

    await sendEmail({
        to:email,
        subject:"Welcome to NovaSearch",
        html:`<h1>Welcome to NovaSearch</h1><p>Thank you for registering, ${username}! at <strong>NovaSearch</strong> we'r excited to have you onboard</p>`,
    })

    res.status(201).json({
        message:"User registered successfully",
        success:true,
        data:{
            id:newUser._id,
            username:newUser.username,
            email:newUser.email,
        }
    })
}


