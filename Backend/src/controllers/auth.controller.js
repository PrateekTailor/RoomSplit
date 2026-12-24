import "dotenv";
import user from "../model/user.js";
import bcrypt from "bcryptjs";
import {setuser} from "../service/auth.js";
import jwt from "jsonwebtoken";
import tokenbloacklist from "../model/tokenblocklist.js";
import hashtoken from "../utils/tokenhosh.js";
const Createnewuser = async (req,res)=>{
    const {Name,Email,Password} = req.body;
    console.log("req.body",req.body);
    
    if(!Name || !Email || !Password){
        return res.status(401).json({message:"Please fill they Info"});
    }   
    const existingemail = await user.findOne({email:Email});
    if(existingemail){
        return res.status(401).json({message:"They Email already Registered try new one"});
    }
    if(Password.length < 6){
        return res.status(401).json({message:"Please Create Strong one"});
    }
    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(Password,salt);

    const saveuser = await user.create({
        name:Name,
        email:Email,
        password:hashpassword
    })
    const token = setuser(saveuser);
    res.cookie(token);
    return res.json({token});
}
const Loginuser=async(req,res)=>{
    const {Email,Password} = req.body;
    if(!Email||!Password){
        return res.status(401).json({message:"Pleasse fill the login info"});
    }
    const existingemail = await user.findOne({email:Email});
    if(!existingemail){
        return res.status(401).json({message:"your email are wrong"});
    }
    const checkpassword = await bcrypt.compare(Password,existingemail.password);
    if(!checkpassword){
        return res.status(401).json({message:"your passwrod are wrong"});
    }
    const token = setuser(existingemail);
    res.cookie(token);
    return res.json({token});
}
const getProfile=(req,res)=>{
    return res.status(200).json({
        sucess:true,
        user:req.user,
    })
}
const UserLogout=async(req,res)=>{
    
        const token = req.headers.authorization.split(" ")[1];
    
        const decoded = jwt.verify(token,process.env.Secret);
    
        const hashtokenvalue = await hashtoken(token);
    
        await tokenbloacklist.create({
            tokenHash:hashtokenvalue,
            expiresAt:new Date(decoded.exp*1000)
        })
        return res.status(200).json({
        sucess:true,
        message:"Logout Sucessfull",
        })
}
export {Createnewuser,Loginuser,getProfile,UserLogout};