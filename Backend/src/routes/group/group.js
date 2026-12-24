import express from "express";
import authmiddleware from "../../middleware/auth.js";
import Creategroup from "../../controllers/group.controller.js";

const router = express.Router();

router.post("/groups",authmiddleware,Creategroup);
// router.get("/groups",);
// router.get("/groups/:groupId",);
// router.post("/groups/join",);
// router.patch("/groups/:groupsId",);
// router.delete("/groups/:groupsId",);


export default router;