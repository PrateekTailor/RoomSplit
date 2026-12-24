import mongoose from "mongoose";

const settlementschema = new mongoose.Schema({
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
    receivedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    amountPaise:{
        type:Number,
        required:true,
    }
})

const settlement = mongoose.model("settlement",settlementschema);

export default settlement;