import mongoose from "mongoose";

const groupmemberschema = new mongoose.Schema({
    groupId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'group',
        required:true,
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    role:{
        type:String,
        enum:["admin","member"],
        required:true,
    }
},{timestamps:true})
groupmemberschema.index(
    {groupId:1,userId:1},
    {unique:true}
);

const groupmember = mongoose.model("groupmember",groupmemberschema);

export default groupmember;