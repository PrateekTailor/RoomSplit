import mongoose from "mongoose";
import group from "../model/group.js";
import groupmember from "../model/groupmember.js";
import expense from "../model/expense.js";

const createexpenseservice = async (
  groupsId,
  UserId,
  description,
  amountpaise,
  paidBy,
  splits,
) => {
  let session;
  try {
    session = await mongoose.startSession();
    session.startTransaction();
    const Group = await group.findById(groupsId).session(session);
    if (!Group) {
      await session.abortTransaction();
      return { status: "not_found" };
    }
    const membership = await groupmember
      .findOne({
        groupId: Group._id,
        userId: UserId,
      })
      .session(session);
    if (!membership) {
      await session.abortTransaction();
      return { status: "forbidden" };
    }
    const paidbymember = await groupmember
      .findOne({
        groupId: Group._id,
        userId: paidBy,
      })
      .session(session);
    if (!paidbymember) {
      await session.abortTransaction();
      return { status: "invalid_payer" };
    }
    for (const split of splits) {
      console.log(split.UserId);
      
      const checksplituserid = await groupmember
        .findOne({
          groupId: Group._id,
          userId: split.UserId,
        })
        .session(session);

        console.log(checksplituserid);
        
      if (!checksplituserid) {
        await session.abortTransaction();
        return { status: "invalid_split_payer" };
      }
    }
    const total = splits.reduce((sum, split) => {
      return sum + split.SharePaise;
    }, 0);
    if (total != amountpaise) {
      await session.abortTransaction();
      return { status: "invalid_split" };
    }
    const createexpense = await expense.create(
      [
        {
          groupId: Group._id,
          description: description,
          amountpaise: amountpaise,
          paidBy: paidBy,
          splits: splits,
        },
      ],
      { session },
    );

    const uniqueusers = new Set(splits.map((split) => split.UserId.toString()));

    if (uniqueusers.size !== splits.length) {
      await session.abortTransaction();
      return { status: "duplicate_split_user" };
    }

    await session.commitTransaction();
    return createexpense[0];
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    await session.endSession();
  }
};
const getallexpense = async (groupsId, userId) => {
  try {
    const Group = await group.findById(groupsId);
    if (!Group) {
      return { status: "not_found" };
    }
    const membership = await groupmember.findOne({
      groupId: Group._id,
      userId: userId,
    });
    if (!membership) {
      return { status: "forbidden" };
    }
    const expenses = await expense
      .find({
        groupId: Group._id,
      })
      .populate("paidBy", "name email")
      .populate("splits.UserId", "name email")
      .sort({ createdAt: -1 });
    return {
      status: "success",
      expenses,
    };
  } catch (error) {
    throw error;
  }
};
const getsinglexpense = async (groupsId, userId, expenseId) => {
  try {
    const Group = await group.findById(groupsId);
    if (!Group) {
      return { status: "not_found" };
    }
    const membership = await groupmember.findOne({
      groupId: Group._id,
      userId: userId,
    });
    if (!membership) {
      return { status: "forbidden" };
    }
    const expenses = await expense
      .findOne({
        _id: expenseId,
        groupId: Group._id,
      })
      .populate("paidBy", "Name Email")
      .populate("splits.UserId", "Name Email");

    if (!expenses) {
      return { status: "expense_not_found" };
    }
    return { status: "success", expenses };
  } catch (error) {
    throw error;
  }
};
const updateexpenseservice = async (
  groupsId,
  userId,
  expenseId,
  description,
  amountpaise,
  paidBy,
  splits,
) => {
  try {
    const Group = await group.findById(groupsId);
    if (!Group) {
      return { status: "not_found" };
    }

    const membership = await groupmember.findOne({
      groupId: Group._id,
      userId: userId,
    });
    if (!membership) {
      return { status: "forbidden" };
    }
    const expenses = await expense.findOne({
      _id: expenseId,
      groupId: Group._id,
    });
    if (!expenses) {
      return { status: "expense_not_found" };
    }
    const isadmin = membership.role === "admin";

    const iscreater = expenses.paidBy.toString() === userId.toString();

    if (!isadmin && !iscreater) {
      return { status: "unauthorized" };
    }

    const updatedata = {};
    if (description !== undefined) {
      if (typeof description !== "string" || description.trim().length === 0) {
        return { status: "invalid_description" };
      }
      updatedata.description = description.trim();
    }
    if (amountpaise !== undefined) {
      if (!Number.isInteger(amountpaise) || amountpaise <= 0) {
        return { status: "invalid_amountpaise" };
      }
      updatedata.amountpaise = amountpaise;
    }
    if (paidBy !== undefined) {
      const payermembership = await groupmember.findOne({
        groupId: Group._id,
        userId: paidBy,
      });
      if (!payermembership) {
        return { status: "invalid_paidBy" };
      }
    }
    if (paidBy !== undefined) {
      updatedata.paidBy = paidBy;
    }
    if (splits !== undefined) {
      const splituser = new Set();
      if (!Array.isArray(splits) || splits.length === 0) {
          return { status: "invalid_split" };
        }
      for (const split of splits) {

        if (!Number.isInteger(split.SharePaise) || split.SharePaise < 0) {
          return { status: "invalid_split_share" };
        }

        const splitmembership = await groupmember.findOne({
          groupId: Group._id,
          userId: split.UserId,
        });
        if (!splitmembership) {
          return { status: "invalid_split_member" };
        }

        const userId = split.UserId.toString();
        if (splituser.has(userId)) {
          return { status: "deuplicate_user_split" };
        }
        splituser.add(userId);
        if(!mongoose.Types.ObjectId.isValid(paidBy) || !mongoose.Types.ObjectId.isValid(split.UserId)){
            return {status:"invalid paidby or split userid"}
        }
      }
    }
    if (splits !== undefined) {
      updatedata.splits = splits;
    }

    if (Object.keys(updatedata).length === 0) {
      return { status: "no_feilds_to_update" };
    }

    const finalamount = amountpaise ?? expenses.amountpaise;

    const finalsplits = splits ?? expenses.splits;

    const total = finalsplits.reduce((sum, split) => {
      return sum + split.SharePaise;
    }, 0);
    if (
      (splits !== undefined || amountpaise !== undefined) &&
      total !== finalamount
    ) {
      return { status: "invalid_split" };
    }
    const updateexpense = await expense.findOneAndUpdate(
      {
        _id: expenseId,
        groupId: Group._id,
      },
      {
        $set: updatedata,
      },
      {
        new: true,
        runValidators: true,
      },
    );
    return {
      status: "success",
      updateexpense,
    };
  } catch (error) {
    return {
      status: "server_error",
    };
  }
};
const deleteexpenseservice = async(groupsId,userId,expenseId)=>{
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
    const expenses = await expense.findOne({
        _id:expenseId,
        groupId:Group._id
    })
    if(!expenses){
        return {status:"expense_not_found"}
    }

    const isadmin = membership.role === "admin";

    const iscreater = expenses.paidBy.toString() === userId.toString();

    if(!isadmin && !iscreater){
        return {status:"unauthorized"}
    }
    const deleteexpense = await expense.findOneAndDelete({
        _id:expenseId,
        groupId:Group._id
    })

    return {
        status:"success",
        deleteexpense
    }
    } catch (error) {
        return {status:"server_error"};
    }
}
export {
  createexpenseservice,
  getallexpense,
  getsinglexpense,
  updateexpenseservice,
  deleteexpenseservice
};
