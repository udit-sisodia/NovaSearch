import userModel from "../models/user.model.js";
import {sendEmail} from "../services/mail.service.js";
import jwt from "jsonwebtoken"


/* 
 @desc Register a new user
 @route POST /api/auth/register
 @access Public
 */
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

    const emailVerificationToken=jwt.sign({
        email:newUser.email
    },process.env.JWT_SECRET)

    await sendEmail({
        to:email,
        subject:"Welcome to NovaSearch",
        html:`  <h1>Welcome to NovaSearch</h1>
                <p>Thank you for registering, ${username}! at <strong>NovaSearch</strong> we're excited to have you onboard</p>
                <p>To verify your email address, please click the link below:</p>
                <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
                <p>If you did not create an account, please ignore this email.</p>
                <p>Best Regards, <br> The NovaSearch Team</p>`,
    })

    res.status(201).json({
        message:"User registered successfully",
        success:true,
        user:{
            id:newUser._id,
            username:newUser.username,
            email:newUser.email,
        }
    })
}


/* 
 @desc Login a user
 @route POST /api/auth/login
 @access Public
 */
export async function loginUser(req,res){
    const {email,password}=req.body
    
    const user=await userModel.findOne({email}).select("+password")

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password",
            success:false,
            err:"User not found"
        })
    }

    const isPasswordValid=await user.comparePassword(password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password",
            success:false,
            err:"Invalid password"
        })
    }

    if(!user.verified){
        return res.status(400).json({
            message:"Please verify your email before logging in",
            success:false,
            err:"Email not verified"
        })
    }

    // Generate JWT token
    const token=jwt.sign({
        id:user._id,
        email:user.email
    },process.env.JWT_SECRET,{
        expiresIn:"7d"
    })

    res.cookie("token",token)

    res.status(200).json({
        message:"Login successful",
        success:true,
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            token
        }
    })
}   


/* 
@desc Verify email address
@route GET /api/auth/verify-email
@access Public
*/
export async function verifyEmail(req,res){
    const {token}=req.query

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    const user=await userModel.findOne({email:decoded.email})

    if(!user){
        return res.status(400).json({
            message:"Invalid token",
            success:false,
            err:"User not found"
        })
    }

    user.verified=true
    await user.save()

    const html= `
    <h1>Email Verified Successfully</h1>
    <p>Your Email has been verified . you can now log in tou your account.</p>
    <a href="http://localhost:3000/login">Login</a>
    `
    res.send(html)
}

export async function getMe(req,res){
    const user=await userModel.findById(req.user.id)

    if(!user){
        return res.status(404).json({
            message:"User not found",
            success:false,
            err:"User not found"
        })
    }

    res.status(200).json({
        message:"User fetched successfully",
        success:true,
        user
    })
}



