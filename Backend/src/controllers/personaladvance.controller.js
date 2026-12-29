import mongoose from "mongoose";
import { createpersonaladvanceservice, getallpersonaladvanceservice, getsinglepersonaladvanceservice, updatepersonaladvanceservice } from "../service/personaladvance";


const createpseronaladvance = async(req,res)=>{
    try {
        const {groupsId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId)){
        return res.status(400).json({message:"invalid group id/syntex check controller"})
    }
    const userId = req.user._id;
    const {amountPaise,description,paidFor} = req.body;
    const personaladvanceservice = await createpersonaladvanceservice(groupsId,userId,paidFor,amountPaise,description);

    if(personaladvanceservice.status === "not_found"){
        return res.status(404).json({message:"group is not found iin service"})
    }
    if(personaladvanceservice.status === "forbidden"){
        return res.status(403).json({message:"your are not member in they group"})
    }
    if(personaladvanceservice.status === "invalid_paidFor"){
        return res.status(404).json({message:"your not paidfor try another think"})
    }
    if(personaladvanceservice.status === "smae_user"){
        return res.status(404).json({message:"both are same user userid or paidby"})
    }
    if(personaladvanceservice.status === "invalid_amount"){
        return res.status(404).json({message:"check amount and fill correctly"})
    }
    if(personaladvanceservice.status === "invalid_description"){
        return res.status(404).json({message:"your description are not valid or not string or empty"})
    }
    if(personaladvanceservice.status === "success"){
        return res.status(201).json({success:true,message:"your personal advance created..",data:personaladvanceservice})
    }
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"enexpected server error "})
    }
}
const Getallpersonaladvance = async(req,res)=>{
    try {
        const {groupsId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId)){
        return res.status(400).json({message:"groupId object are not found in controller"})
    }
    const userId = req.user._id;
    const allpersonaladvanceservice = await getallpersonaladvanceservice(groupsId,userId);
    if(allpersonaladvanceservice === "not_found"){
        return res.status(404).json({message:"Group are not found in service"})
    }
    if(allpersonaladvanceservice === "forbidden"){
        return res.status(403).json({message:"your are not group member "})
    }
    if(allpersonaladvanceservice === "personaladvance are not found"){
        return res.status(404).json({message:"your personal advamce are not found"})
    }
    if(allpersonaladvanceservice === "success"){
        return res.status(404).json({success:true,message:"found personal advance",data:allpersonaladvanceservice})
    }
    } catch (error) {
        return res.status(500).json({message:"unexpected service error"})
    }   
}
const getsinglepersonaladvance = async(req,res)=>{
    try {
        const {groupsId,advanceId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId)){
        return res.status(400).json({message:"object id are not found"})
    }
    const userId = req.user._id;

    const singlepersonaladvance = await getsinglepersonaladvanceservice(groupsId,userId,advanceId);

    if(singlepersonaladvance.status === "not_found"){
        return res.status(404).json({message:"gourp are not found"})
    }
    if(singlepersonaladvance.status === "forbidden"){
        return res.status(403).json({message:"your are not group member "})
    }
    if(singlepersonaladvance.status === "your personal advance are not found"){
        return res.status(404).json({message:"your personal advance are not found"})
    }
    if(singlepersonaladvance.status === "success"){
        return res.status(200).json({message:"successfull found your personaladvance"})
    }
    } catch (error) {
        return res.status(500).json({message:"unexpcted service error"})
    }
}
const updatepersonaladvance = async(req,res)=>{
    const {groupsId,advanceId} = req.params;
    if(!mongoose.Types.ObjectId.isValid(groupsId)||!mongoose.Types.ObjectId.isValid(advanceId)){
        return res.status(400).json({message:"in group or advance objectId not found"})
    }
    const userId = req.user._id;
    const updatedata = req.body;
    if(!updatedata || typeof updatedata !== "object" || Array.isArray(updatedata)||Object.keys(updatedata).length === 0){
        return res.status(404).json({message:"updatedata are not found "})
    }
    const updatepersonaladvance = await updatepersonaladvanceservice(groupsId,userId,advanceId,updatedata);
    if(updatepersonaladvance.status === "not_found"){
        return res.status(404).json({message:"group are not found"})
    }
    if(updatepersonaladvance.status === "forbidden"){
        return res.status(403).json({message:"you are not group member"})
    }
    if(updatepersonaladvance.status === "personal advance_not_found"){
        return res.status(404).json({message:"personal advance are not found"})
    }
    if(updatepersonaladvance.status === "forbidden"){
        return res.status(404).json({message:"personal advance are not equal padiby to userid"})
    }
    if(updatepersonaladvance.status === "invalid_fields"){
        return res.status(404).json({message:"invalidfeilds length are less"})
    }
    if(updatepersonaladvance.status === "empty_update"){
        return res.status(404).json({message:"requestfeilds length are 0"})
    }

}
export {createpseronaladvance,Getallpersonaladvance,getsinglepersonaladvance,updatepersonaladvance};