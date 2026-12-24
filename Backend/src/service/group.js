import mongoose from "mongoose"
import Genreateinvitecode from "../utils/genreateinvitecode.js";
import group from "../model/group.js";
import groupmember from "../model/groupmember.js";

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

export default creategroupservice;