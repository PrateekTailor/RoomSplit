import mongoose from "mongoose";

const activitylogschema = new mongoose.Schema({
    groupID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'group',
        required:true,
    },
    performedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    action:{
        type:String,
        enum:[
            "EXPENSE_CREATED",
            "EXPENSE_UPDATED",
            "EXPENSE_DELETED",
            "SETTLEMENT_DONE",
            "MEMBER_JOINED",
        ],
        required:true,
    },
    refrenceId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    refrenceModel:{
        type:String,
        enum:[
            "Expense",
            "Settlement",
            "PersonalAdvance",
            "Repayment",
        ]
    }
})

const activitylog = mongoose.model("activitylog",activitylogschema);

export default activitylog;