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
    }
},{timestamps:true})

const personaladvance = mongoose.model("personaladvance",personaladvanceschema);

export default personaladvance;