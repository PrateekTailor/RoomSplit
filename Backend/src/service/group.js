import mongoose from "mongoose"
import Genreateinvitecode from "../utils/genreateinvitecode.js";
import group from "../model/group.js";
import groupmember from "../model/groupmember.js";
import expense from "../model/expense.js";
import personalladvance from "../model/personaladvance.js";
import repayment from "../model/personaladvance.js";
import settlement from "../model/settlement.js";
import activitylog from "../model/activitylog.js";

const creategroupservice = async(Name,userId)=>{
    let session;

    try {
    session = await mongoose.startSession();

    session.startTransaction();

    const inviteCode = Genreateinvitecode();

    const [creategroup] = await group.create(
        [{name:Name,createdBy:userId,inviteCode:inviteCode}],
        {session}
    )
    const [Groupmember] = await groupmember.create([{
        groupId:creategroup._id,
        userId:userId,
        role:"admin",}],
        {session}
    )

    await session.commitTransaction();

    return creategroup;
    
    } catch (error) {
        await session.abortTransaction();
        throw error;
    } finally {
        await session.endSession();
    }
}
const getusergroupservice = async(userId)=>{
    try {
        const membership = await groupmember.find({
        userId:userId,
    }).populate("groupId");
    return membership;
    } catch (error) {
        throw error;
    }
}
const getsinglegroupservice = async(groupId,userId)=>{
    try {
        const membership = await groupmember.findOne({
        groupId:groupId,
        userId:userId,
    }).populate("groupId")

    if(!membership){
        return null;
    }
    return membership.groupId;
    } catch (error) {
        console.log("found error to getting the single user",error);
        throw error;
    }
}
const joingroupservice = async(inviteCode,userId)=>{
    try {
        const Group = await group.findOne({inviteCode:inviteCode.trim().toUpperCase()})
    if(!Group){
        return {status:"not_found"};
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId,
    });
    if(membership){
        return {status:"already_member"};
    }
    const createmembership = await groupmember.create({
        userId:userId,
        groupId:Group._id,
        role:"member",
    })
    return {status:"joined",
        group:Group,
        membership:createmembership,
    };
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const updategroupservice = async(groupId,userId,Name)=>{
    const Group = await group.findById(groupId);
    if(!Group){
        return {status:"not_found"};
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId,
    })
    if(!membership){
        return {status:"forbidden"}
    }
    if(membership.role!=="admin"){
        return {status:"forbidden"};
    }
    const updategroupname = await group.findByIdAndUpdate(
        groupId,
        {
            name:Name,
        },
        {
            returnDocument:"after",
            runValidators:true,
        }
    )
    return{
       status:"updated", 
       updategroupname
    }
}
const deletegroupservice = async(groupsId,userId)=>{
    let session;
        
    try {
        session = await mongoose.startSession();
        session.startTransaction();

        const Group = await group.findById(groupsId).session(session);
        if(!Group){
            await session.abortTransaction();
            return {status:"not_found"}
        }
        const membership = await groupmember.findOne({
            groupId:Group._id,
            userId:userId,
        }).session(session);
        if(!membership){
            await session.abortTransaction();
            return {status:"forbidden"}
        }
        if((membership.role !== "admin")){
            await session.abortTransaction();
            return {status:"forbidden"}
        }
        const adances = await personalladvance.find({
            groupsId:Group._id
        }).session(session);

        const advanceIds = adances.map((advance)=>advance._id);

        await repayment.deleteMany({
            advanceId:{$in:advanceIds}
        }).session(session);

        await personalladvance.deleteMany({
            groupsId:Group._id
        }).session(session);

        await expense.deleteMany({
            groupsId:Group._id
        }).session(session);

        await settlement.deleteMany({
            groupsId:Group._id,
        }).session(session);

        await activitylog.deleteMany({
            groupsId:Group._id
        }).session(session);

        await groupmember.deleteMany({
            groupsId:Group._id
        }).session(session);

        await group.deleteOne({
            _id:Group._id
        }).session(session);

        await session.commitTransaction();

        return {status:"deleted"};
    } catch (error) {
        console.log("delete service error",error);
        
         if(session?.inTransaction()){
            await session.abortTransaction();
        }
        throw error;
    } finally{
        if(session){
            await session.endSession();
        }
    }
}
export {creategroupservice,getusergroupservice,getsinglegroupservice,joingroupservice,updategroupservice,deletegroupservice};