import express from "express";
import {Createnewuser,getProfile,Loginuser, UserLogout } from "../../controllers/auth.controller.js";
import authmiddleware from "../../middleware/auth.js";

const router = express.Router();

router.post("/auth/register",Createnewuser);
router.post("/auth/login",Loginuser);
router.post("/auth/logout",authmiddleware,UserLogout);
router.get("/auth/me",authmiddleware,getProfile);

export default router;
