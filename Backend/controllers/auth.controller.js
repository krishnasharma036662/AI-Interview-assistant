// frontend data 
// create user
// token
// cookie store

import User from "..models/user.model.js"
import getoken from "../config/token.js"


export const googleAuthregister = async(req,res)=>{
    try{
        const {name,email} = req.body;
        let user = await User.findOne({email})
        if(!user){
            user = await User.create({
                name,
                email
            })
            let token = await getoken(user._id)
            res.cookie("token",token,{
                http:true,
                secure:true,
                sameSite:"strict",
                maxAge:7*24*60*60*1000,
            })
            return res.status(200).json(user)

        }
    }catch(err){
        console.log(`Google auth error:${err}`)
    }
}

export const logout = async (req,res)=>{
    try{
        await res.clearCookie("token");
        return res.status(200).json({message:"Logout Successfull"})
    }catch(error){
        console.log(error)
    }
}