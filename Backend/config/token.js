import jwt from "jsonwebtoken"
import config from "./config"

export const gentoken = async (userID)=>{
    try{
    const token = jwt.sign(userID,config.Jwt_secret,{expiresIn:"1d"})
    return token
}catch(err){
    console.log(err)
}
}