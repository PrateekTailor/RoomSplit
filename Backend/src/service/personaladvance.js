import group from "../model/group.js";
import groupmember from "../model/groupmember.js";
import personaladvance from "../model/personaladvance.js";


const createpersonaladvanceservice = async(groupsId,userId,paidFor,amountPaise,description)=>{
    try {
        const Group = await group.findById(groupsId);
    if(!Group){
        return {status:"not_found"}
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId
    })
    if(!membership){
        return {status:"forbidden"}
    }
    const paidformem = await groupmember.findOne({
        groupId:Group._id,
        userId:paidFor,
    })
    if(!paidformem){
        return {status:"invalid_paidFor"}
    }
    if(userId === paidFor){
        return {status:"smae_user"}
    }
    if(!Number.isInteger(amountPaise) || amountPaise <= 0){
        return {status:"invalid_amount"}
    }
    if(typeof description !== "string" || description.trim().length === 0){
        return {status:"invalid_description"}
    }
    const createpersonaladvance = await personaladvance.create({
        groupId:Group._id,
        paidBy:userId,
        paidFor:paidFor,
        amountPaise:amountPaise,
        description:description
    })
    return {status:"success",createpersonaladvance}
    } catch (error) {
        console.log("error in service from personaladvance");
        throw error;
    }
}
const getallpersonaladvanceservice = async(groupsId,userId)=>{
    try {
        const Group = await group.findById(groupsId);
    if(!Group){
        return {status:"not_found"}
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId
    })
    if(!membership){
        return {status:"forbidden"}
    }
    const findpersonaladvance = await personaladvance.find({
        groupId:Group._id
    }).populate("paidBy","name email").populate("paidFor","name email")
    if(!findpersonaladvance){
        return {status:"personaladvance are not found"}
    }
    return {
        status:"success",
        findpersonaladvance
    }
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const getsinglepersonaladvanceservice = async(groupsId,userId,advanceId)=>{
    try {
        const Group = await group.findById(groupsId);
    if(!Group){
        return {status:"not_found"}
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId,
    })
    if(!membership){
        return {status:"forbidden"}
    }
    const findpersonaladvance = await personaladvance.find({
        groupId:Group._id,
        _id:advanceId,
    }).populate("paidBy","name Email")
    .populate("paidFor","name Email")

    if(!findpersonaladvance){
        return {status:"your personal advance are not found"}
    }
    return {status:"success",findpersonaladvance}
    } catch (error) {
        console.log(error);
        throw error;
    }
}
const updatepersonaladvanceservice = async(groupsId,userId,advanceId,updatedata)=>{
   try {
     const Group = await group.findById(groupsId);
    if(!Group){
        return {status:"not_found"}
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId
    })
    if(!membership){
        return {status:"forbidden"}
    }
    const findpersonaladvance = await personaladvance.findOne({
        _id:advanceId,
        groupId:Group._id,
    })
    if(!findpersonaladvance){
        return {status:"personal advance_not_found"}
    }

    if(findpersonaladvance.paidBy.toString() !== userId.toString()){
        return {status:"forbidden"}
    }

    const allowedfeilds = [
        "paidFor",
        "amountPaise",
        "description"
    ]

    const requestfields = Object.keys(updatedata);

    const invalidfields = requestfields.filter(
        (field) => !allowedfeilds.includes(field)
    );
    if(invalidfields.length > 0){
        return {status:"invalid_fields"}
    }

    if(requestfields.length === 0){
        return {status:"empty_update"}
    }

    const newpaidFor = updatedata.paidFor ?? findpersonaladvance.paidFor;

    const newAmountPaise = updatedata.amountPaise ?? findpersonaladvance.amountPaise;
    const newDescription = updatedata.description ?? findpersonaladvance.description;

    const paidformember = await groupmember.findOne({
        groupId:Group._id,
        userId:newpaidFor,
    })
    if(!paidformember){
        return {status:"inavlid_paidfor"}
    }
    if(newpaidFor.toString() === findpersonaladvance.paidBy.toString()){
        return {status:"Same_user"}
    }
            if (
            !Number.isInteger(newAmountPaise) ||
            newAmountPaise <= 0
        ) {
            return { status: "invalid_amount" };
        }

        if (
            typeof newDescription !== "string" ||
            !newDescription.trim()
        ) {
            return { status: "invalid_description" };
        }

        const updateFields = {};

        if (updatedata.paidFor !== undefined) {
            updateFields.paidFor = newpaidFor;
        }

        if (updatedata.amountPaise !== undefined) {
            updateFields.amountPaise = newAmountPaise;
        }

        if (updatedata.description !== undefined) {
            updateFields.description = newDescription.trim();
        }

        const updatedAdvance = await personaladvance.findOneAndUpdate(
            {
                _id: advanceId,
                groupId: Group._id
            },
            {
                $set: updateFields
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        return {
            status: "success",
            advance: updatedAdvance
        };
   } catch (error) {
        console.log(error);
        throw error;
   }
}
const deletepersonaladvanceservice = async(groupsId,userId,advanceId)=>{
    try {
        const Group = await group.findById(groupsId);
    if(!Group){
        return {status:"not_found"}
    }
    const membership = await groupmember.findOne({
        groupId:Group._id,
        userId:userId,
    })
    if(!membership){
        return {status:"forbidden"}
    }
    const findpersonaladvance = await personaladvance.findOne({
        _id:advanceId,
        groupId:Group._id,
    })
    if(!findpersonaladvance){
        return {status:"advance_not_found"}
    }
    if(findpersonaladvance.paidBy.toString() !== userId.toString()){
        return {status:"forbidden"}
    }
    const deleteadvance = await personaladvance.findOneAndDelete({
        _id:advanceId,
        groupId:Group._id,
    })
    return {
        status:"success",
        deleteadvance,
    }
    } catch (error) {
        console.log(error);
        throw error;
    }
}
export {createpersonaladvanceservice,getallpersonaladvanceservice,getsinglepersonaladvanceservice,updatepersonaladvanceservice,deletepersonaladvanceservice};