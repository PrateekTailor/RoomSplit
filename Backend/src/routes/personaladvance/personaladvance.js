import express from "express";
import authmiddleware from "../../middleware/auth.js";
import { createpseronaladvance, deletepersonaladvance, Getallpersonaladvance, getsinglepersonaladvance, updatepersonaladvance } from "../../controllers/personaladvance.controller.js";

const router = express.Router();

router.post("/groups/:groupsId/advances",authmiddleware,createpseronaladvance);
router.get("/groups/:groupsId/advances",authmiddleware,Getallpersonaladvance);
router.get("/groups/:groupsId/advances/:advanceId",authmiddleware,getsinglepersonaladvance);
router.patch("/groups/:groupsId/advances/:advanceId",authmiddleware,updatepersonaladvance);
router.delete("/groups/:groupsId/advances/:advanceId",authmiddleware,deletepersonaladvance);

export default router;

