import mongoose from "mongoose";
import config from "./config.js";

const connectdb = async ()=>{
    try{
        await mongoose.connect(config.MongoUri);
        console.log("database connected")
    }
    catch(err){
        console.log(err);
    }
}

export default connectdb;