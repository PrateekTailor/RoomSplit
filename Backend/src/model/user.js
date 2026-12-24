import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name:{
        type:String,
        unique:true,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true})

const user = mongoose.model("user",userschema);

export default user;