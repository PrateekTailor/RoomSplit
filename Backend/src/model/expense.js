import mongoose from "mongoose";

const expenseschema = new mongoose.Schema({
    groupId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'group',
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    amountpaise:{
        type:Number,
        required:true,
    },
    paidBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    splits:[
        {
            UserId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'user',
            },
            SharePaise:{
                type:Number,
                required:true,
            }
        }
    ]
})

const expense = mongoose.model("expense",expenseschema);

export default expense;