import mongoose from "mongoose";

const repaymentschema = new mongoose.Schema({
    advanceId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'personaladvance',
        required:true,
    },
    paidBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    receivedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    amountPaise:{
        type:Number,
        required:true,
        min:1,
        validate:{
            validator:Number.isInteger,
            message:"Amount must be integer"
        }
    }
},{timestamps:true})

const repayment = mongoose.model("repayment",repaymentschema);

export default repayment;