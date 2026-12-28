import express from "express";
import authmiddleware from "../../middleware/auth.js";
import {Creategroup, deletegroup, Getsingleuser, Getusergroup, joinusinginvitecode, updategroup,} from "../../controllers/group.controller.js";

const router = express.Router();

router.post("/groups",authmiddleware,Creategroup);
router.get("/groups",authmiddleware,Getusergroup);
router.get("/groups/:groupId",authmiddleware,Getsingleuser);
router.post("/groups/join",authmiddleware,joinusinginvitecode);
router.patch("/groups/:groupsId",authmiddleware,updategroup);
router.delete("/groups/:groupsId",authmiddleware,deletegroup);

export default router;