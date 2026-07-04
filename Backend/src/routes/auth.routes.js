import userModel from "../models/user.model.js";
import {registerValidator,loginValidator} from "../validators/auth.validator.js";
import {registerUser,loginUser, verifyEmail} from "../controllers/auth.controller.js";
import {Router} from "express";

const authRouter = Router();

/* 
@desc Register a new user
@route POST /api/auth/register
@access Public
*/
authRouter.post("/register", registerValidator, registerUser)

/* 
@desc Login a user
@route POST /api/auth/login
@access Public
*/
authRouter.post("/login", loginValidator, loginUser)

/* 
@desc Verify email address
@route GET /api/auth/verify-email
@access Public
*/
authRouter.get("/verify-email", verifyEmail )

export default authRouter;
    