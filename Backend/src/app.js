import "dotenv/config";
import dns from "node:dns";
import express from "express";
const app = express();
const PORT = process.env.PORT
import auth from "./routes/authentication/auth.js";
import balancesettlements from "./routes/balancesettlement/balancesettlement.js";
import repayments from "./routes/repayment/repayment.js";
import dashboard from "./routes/dashboard/dashboard.js";
import expense from "./routes/expense/expense.js";
import group from "./routes/group/group.js";
import groupmember from "./routes/groupmember/groupmember.js";
import personaladvance from "./routes/personaladvance/personaladvance.js";
import connectDB from "./config/db.js";


app.use(express.json());

dns.setServers(["1.1.1.1", "8.8.8.8"]);


connectDB(process.env.MONGO_URI,{
    autoSelectFamilt:false,
});

app.use("/api/auth",auth);
app.use("/api/balance&settlements",balancesettlements);
app.use("/api/repayments",repayments);
app.use("/api/dashboard",dashboard);
app.use("/api/expense",expense);
app.use("/api/group",group);
app.use("/api/groupmember",groupmember);
app.use("/api/personaladvance",personaladvance);

app.listen(PORT,()=>console.log("server start"));
