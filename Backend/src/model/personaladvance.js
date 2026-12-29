import mongoose from "mongoose";

const personaladvanceschema = new mongoose.Schema({
    groupId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'group',
        required:true,
    },
    paidBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    paidFor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    amountPaise:{
        type:Number,
        required:true,
        min: 1,
        validate:{
            valodator:Number.isInteger,
            message:"enter only integer not word"
        }
    },
    description:{
        type:String,
        required:true,
        trim:true,
        minlength:2,
        maxlength:200
    }
},{timestamps:true})

const personaladvance = mongoose.model("personaladvance",personaladvanceschema);

export default personaladvance;