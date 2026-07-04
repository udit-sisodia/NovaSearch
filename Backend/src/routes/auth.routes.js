import userModel from "../models/user.model.js";
import registerValidator from "../validators/auth.validator.js";
import {registerUser} from "../controllers/auth.controller.js";
import {Router} from "express";

const authRouter = Router();

authRouter.post("/register", registerValidator, registerUser)

export default authRouter;
    