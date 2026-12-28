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
        min:1,
        validate:{
            validator:Number.isInteger,
            message:"Amount must be an Integer",
        }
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
                required:true,
            },
            SharePaise:{
                type:Number,
                required:true,
                min:0,
                validate:{
                validator:Number.isInteger,
                message:"Amount must be an Integer",
               }
            }
        }
    ]
},{timestamps:true})

const expense = mongoose.model("expense",expenseschema);

export default expense;