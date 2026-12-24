import creategroupservice from "../service/group.js";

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
export default Creategroup;

