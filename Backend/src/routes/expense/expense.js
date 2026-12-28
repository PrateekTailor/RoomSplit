import express from "express";
import authmiddleware from "../../middleware/auth.js";
import { createexpense, deleteexpenses, Getallexpenses, Getsingleexpense, updateexpenses } from "../../controllers/expense.controller.js";

const router = express.Router();

router.post("/groups/:groupsId/expense",authmiddleware,createexpense);
router.get("/groups/:groupsId/expense",authmiddleware,Getallexpenses);
router.get("/:groupsId/expense/:expenseId",authmiddleware,Getsingleexpense);
router.patch("/:groupsId/expense/:expenseId",authmiddleware,updateexpenses);
router.delete("/:groupsId/expense/:expenseId",authmiddleware,deleteexpenses);

export default router;