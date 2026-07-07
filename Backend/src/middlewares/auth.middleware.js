import jwt from "jsonwebtoken"

export async function authUser(req,res,next){
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Not authorized, token missing",
            success:false,
            err:"Token missing"
        })
    }

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    req.user=decoded
    next()
}