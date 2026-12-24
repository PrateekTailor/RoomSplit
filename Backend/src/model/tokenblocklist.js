import mongoose from "mongoose";

const tokenbloacklisted = new mongoose.Schema({
    tokenHash:{
        type:String,
        unique:true,
        required:true,
    },
    expiresAt:{
        type:Date,
        required:true,
        index:{
            expires:0
        }
    }
},{timestamps:true});

const tokenblocklist = mongoose.model("tokenblocklist",tokenbloacklisted);

export default tokenblocklist;