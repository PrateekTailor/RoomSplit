import mongoose from "mongoose";
import {creategroupservice, deletegroupservice, getsinglegroupservice, getusergroupservice, joingroupservice, updategroupservice} from "../service/group.js";

const Creategroup = async(req,res)=>{
    try {
        const {Name} = req.body;
    const userId = req.user._id;
    if(!Name){
        return res.status(400).json({message:"Group name are empty!"});
    }
    const createdgroup = await creategroupservice(Name.trim(),userId);

    return res.status(201).json({
        sucess:true,
        message:"Group sucessfully created",
        data:createdgroup,
    });
    } catch (error) {
        console.log("error",error);
        return res.status(401).json({sucess:false,message:"get Some Error to creating group",stack:error.stack})
    } 
}
const Getusergroup = async(req,res)=>{
    try {
        const userId = req.user._id;
        const membership = await getusergroupservice(userId);
        return res.status(200).json({sucess:true,message:"your gourp found",data:membership});
    } catch (error) {
        console.log("get error from controller",error);
        return res.status(500).json({sucess:false,message:"get error service data are not receive corectly"})
    }
}
const Getsingleuser = async(req,res)=>{
    try {
        const {groupId} = req.params;
    const userId = req.user._id;

    if(!mongoose.Types.ObjectId.isValid(groupId)){
        return res.status(400).json({message:"groupId is not valid objectId"})
    }
    const singlegroup = await getsinglegroupservice(groupId,userId);
    if(!singlegroup){
        return res.status(400).json({sucess:false,message:"group not found so your not in the memeber of group"})
    }
    return res.status(200).json({sucess:true,message:"found single group",data:singlegroup})
    } catch (error) {
        console.log("get some error from controller/service",error);
        return res.status(500).json({message:"get some error from controller / service"})
    }
}
const joinusinginvitecode =async(req,res)=>{
    try {
        const inviteCode = req.body.inviteCode;
    const userId = req.user._id; 
    if(!inviteCode){
        return res.status(400).json({message:"invitecode not found"});
    }
    const joinservice = await joingroupservice(inviteCode,userId);
    if(joinservice.status === "not_found"){
        return res.status(404).json({message:"group not found"})
    }
    if(joinservice.status === "already_member"){
        return res.status(409).json({message:"user is already member"})
    }
    if(joinservice.status === "joined"){
        return res.status(201).json({success:true,message:"user joined in group",data:joinservice});
    }
    return res.status(500).json({success:true,messgae:"unexpected service response"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({messgae:"has issue in join service or controller"});
    }
}
const updategroup = async(req,res)=>{
    try {
        const {groupsId} = req.params;
    const {Name} = req.body;
    const userId = req.user._id;
    if(!mongoose.Types.ObjectId.isValid(groupsId))   {
        return res.status(400).json({message:"groupid is not valid objet"})
    }
    if(!Name){
        return res.status(400).json({message:"new Name are not given"})
    }
    const updategroupname = await updategroupservice(groupsId,userId,Name);
    if(updategroupname.status === "not_found"){
        return res.status(404).json({message:"group are not found"})
    }
    if(updategroupname.status === "forbidden"){
        return res.status(403).json({message:"your are not authorized"})
    }
    if(updategroupname.status === "updated"){
        return res.status(200).json({success:true,message:"group name update success",data:updategroupname})
    }
    return res.status(500).json({message:"unexpected service error"});
    } catch (error) {
           console.log(error);
        return res.status(500).json({messgae:"has issue in updating group name"});
    }
}
const deletegroup = async(req,res)=>{
    try {
    const {groupsId} = req.params;

    // console.log("req.params",req.params);
    // console.log("groupId",groupId);
    // console.log("valid",mongoose.Types.ObjectId.isValid(groupId));
    
    if(!mongoose.Types.ObjectId.isValid(groupsId)){
        return res.status(400).json({message:"groupid is not valid"})
    }
    
    const userId = req.user._id;
    const deletionservice = await deletegroupservice(groupsId,userId);
    if(deletionservice.status === "not_found"){
        return res.status(404).json({message:"Group is not found"})
    }
    if(deletionservice.status === "forbidden"){
        return res.status(403).json({message:"your req are not access"})
    }
    if(deletionservice.status === "deleted"){
        return res.status(200).json({success:true,message:"Deleted",data:deletionservice})
    }
    return res.status(500).json({message:"unexpected service error"});
} catch (error) {
    return res.status(400).json({messgae:"error in service or controller in deletegroup"})
}
}
export { Creategroup,Getusergroup,Getsingleuser,joinusinginvitecode,updategroup,deletegroup};

