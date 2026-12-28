import mongoose from "mongoose";
import { createexpenseservice, deleteexpenseservice, getallexpense, getsinglexpense, updateexpenseservice } from "../service/expense.js";
import { raw } from "express";
import { getsinglegroupservice } from "../service/group.js";
import user from "../model/user.js";


const createexpense = async(req,res)=>{
try {
        const {groupsId} = req.params;
        const UserId = req.user._id;
        const {description,amountpaise,paidBy,splits} = req.body;
        if(!mongoose.Types.ObjectId.isValid(groupsId)){
            return res.status(400).json({message:"group objectid is not validate in createxpense"})
        }
        if(!description.trim() || !Number.isInteger(amountpaise) || !paidBy ||!Array.isArray(splits) || splits.length === 0){
            return res.status(400).json({message:"check input field correctly and full fiill them"})
        }
        const createservice = await createexpenseservice(groupsId,UserId,description,amountpaise,paidBy,splits);

        if(createservice.status === "not_found"){
            return res.status(404).json({messgae:"Group are not found"})
        }
        if(createservice.status === "forbidden"){
            return res.status(403).json({messgae:"user are not group member"})
        }
        if(createservice.status === "invalid_payer"){
            return res.status(400).json({messgae:"paidby is not group member"})
        }
        if(createservice.status === "invalid_split"){
            return res.status(400).json({messgae:"split sum are not equal to total"})
        }
        if(createservice.status === "duplicate_split"){
            return res.status(400).json({messgae:"in split has duplicate user"})
        }
        return res.status(201).json({success:true,message:"expense are created successfully",data:createservice});
    } catch (error) {
        return res.status(400).json({message:"found error in createexpense controller / createservice"})
    }
}
const Getallexpenses = async(req,res)=>{
    try {
            const {groupsId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId)){
        return res.status(400).json({message:"objectid not met check any route grammer mistake"})
    }
    const userId = req.user._id;
    const getservice = await getallexpense(groupsId,userId);
    if(getservice.status === "not_found"){
        return res.status(404).json({message:"group are not found"})
    }
    if(getservice.status === "forbidden"){
        return res.status(403).json({message:"your are not any group member"})
    }
    if(getservice.status === "success"){
        return res.status(200).json({success:true,message:"Found all expenses",data:getservice.expenses})
    }
    } catch (error) {
        return res.status(500).json({message:"found  some error in controller / get all expense service"})
    }
}
const Getsingleexpense = async(req,res)=>{
    try {
        const {groupsId,expenseId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId) || !mongoose.Types.ObjectId.isValid(expenseId)){
          return res.status(400).json({message:"groupId or expenseId are not detected objectid check grammer or object"})
    }
    const userId = req.user._id;

    const singleexpenseservice = await getsinglexpense(groupsId,userId,expenseId);
    if(singleexpenseservice.status === "not_found"){
        return res.status(400).json({message:"group are not found from your groupId"})
    }
    if(singleexpenseservice.status === "forbidden"){
        return res.status(403).json({message:"your are not group member"})
    }
    if(singleexpenseservice.status === "expense_not_found"){
        return res.status(404).json({message:"your expense are not found"})
    }
    if(singleexpenseservice.status === "success"){
        return res.status(200).json({success:true,message:"your expense found",data:singleexpenseservice.expenses})
    }
    } catch (error) {
        return res.status(500).json({message:"unexpected service error"})   
    }
}
const updateexpenses = async (req,res)=>{
    try {
        const {groupsId,expenseId} = req.params;
        if(!mongoose.Types.ObjectId.isValid(groupsId)||!mongoose.Types.ObjectId.isValid(expenseId)){
            return res.status(400).json({message:"invalid group or expense id check grammers or controller"})
        }
        const userId = req.user._id;
        const {description,amountpaise,paidBy,splits} = req.body;

        const updateservice = await updateexpenseservice(groupsId,userId,expenseId,description,amountpaise,paidBy,splits);

        if(updateservice.status === "not_found"){
            return res.status(404).json({message:"group is not found"})
        }
        if(updateservice.status === "forbidden"){
            return res.status(403).json({message:"user is not group member"})
        }
        if(updateservice.status === "expense_not_found"){
            return res.status(404).json({message:"expense are not found"})
        }
        if(updateservice.status === "unauthorized"){
            return res.status(403).json({message:"user are not authorized for updating group"})
        }
        if(updateservice.status === "invalid_description"){
            return res.status(400).json({message:"description are not  valid enter valid one"})
        }
        if(updateservice.status === "invalid_amountpaise"){
            return res.status(400).json({message:"Amount  are not valid enter valid one"})
        }
        if(updateservice.status === "invalid_paidBy"){
            return res.status(400).json({message:"paid user are not group member"})
        }
        if(updateservice.status === "invalid_split_share"){
            return res.status(400).json({message:"enter correct spli share"})
        }
        if(updateservice.status === "invalid_split_member"){
            return res.status(400).json({message:"split user are not group member"})
        }
        if(updateservice.status === "deuplicate_user_split"){
            return res.status(400).json({message:"user enter multiple times value/ duplicate user"})
        }
        if(updateservice.status === "invalid_split"){
            return res.status(400).json({message:"split are not valid check correctly"})
        }
        if(updateservice.status === "invalid paidby or split userid"){
            return res.status(400).json({message:"invalid object id paidBy and split"})
        }
        if(updateservice.status === "no_feilds_to_update"){
            return res.status(400).json({message:"no feild to update"})
        }
        if(updateservice.status === "invalid_split"){
            return res.status(400).json({message:"split total is not equal to finalamount"})
        }
        if(updateservice.status === "success"){
            return res.status(200).json({success:true,message:"update successfull",data:updateservice})
        }
        
    } catch (error) {
        if(updateservice.status === "server_error"){
            return res.status(500).json({message:"unexpected service server error"})
        }
    }
}
const deleteexpenses = async(req,res)=>{
   try {
     const {groupsId,expenseId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId) || !mongoose.Types.ObjectId.isValid(expenseId)){
        return res.status(400).json({message:"in groupId and expenseId objeect id are not found so check controller ids"})
    }
    const userId = req.user._id;
    const deleteservice = await deleteexpenseservice(groupsId,userId,expenseId);

    if(deleteservice.status === "not_found"){
        return res.status(404).json({message:"Group is not found"})
    }
    if(deleteservice.status === "forbidden"){
        return res.status(403).json({message:"your are not group member"})
    }
    if(deleteservice.status === "expense_not_found"){
        return res.status(404).json({message:"your expense are not found"})
    }
    if(deleteservice.status === "unauthorized"){
        return res.status(404).json({message:"your are not access to delete expense"})
    }
    if(deleteservice.status === "success"){
        return res.status(200).json({message:"delete successfull complete"})
    }
   } catch (error) {
    if(deleteservice.status === "server_error"){
    return res.status(500).json({message:"unexpected service server  error"})
    }
   }
}
export {createexpense,Getallexpenses,Getsingleexpense,updateexpenses,deleteexpenses};
