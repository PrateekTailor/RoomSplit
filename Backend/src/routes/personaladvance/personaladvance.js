import express from "express";
import authmiddleware from "../../middleware/auth";
import { createpseronaladvance, Getallpersonaladvance, getsinglepersonaladvance } from "../../controllers/personaladvance.controller";

const router = express.Router();

router.post("/groups/:groupsId/advances",authmiddleware,createpseronaladvance);
router.get("/groups/:groupsId/advances",authmiddleware,Getallpersonaladvance);
router.get("/advances/:advanceId",authmiddleware,getsinglepersonaladvance);
router.patch("/advances/:advanceId",authmiddleware,);

export default router;

