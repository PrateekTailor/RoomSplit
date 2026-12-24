import mongoose from "mongoose";

const groupschema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxlength:50,
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    inviteCode:{
        type:String,
        unique:true,
        required:true,
        trim:true,
        uppercase:true,
    }
},{timestamps:true})

const group = mongoose.model("group",groupschema);

export default group;