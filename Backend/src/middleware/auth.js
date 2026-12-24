import { getuser } from "../service/auth.js";
import user from "../model/user.js";
import hashtoken from "../utils/tokenhosh.js";
import tokenblocklist from "../model/tokenblocklist.js";


const authmiddleware=async(req,res,next)=>{
    const header = req.headers["authorization"];
    if(!header||!header.startsWith("Bearer ")){
        return res.status(401).json({message:"header {token} are not present "});
    }
    const sheader = header.split("Bearer ")[1];
    const checkuser = getuser(sheader);
    if(!checkuser){
        return res.status(401).json({message:"user token are not found so please first login or signup"})
    }
    const hashtokenvalue = await hashtoken(sheader);

    const blacklist = await tokenblocklist.findOne({
        tokenHash:hashtokenvalue,
    })
    if(blacklist){
        return res.status(401).json({
            sucess:false,
            message:"taken has been revoled login again"
        })
    }
    const userdata = await user.findById(checkuser._id).select("-password");
    if(!userdata){
        return res.status(401).json({message:"user are not found"});
    }
    req.user = userdata;
    next();
}
export default authmiddleware;
