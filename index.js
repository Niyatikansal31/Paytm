import express from "express";
import UserRoute from "./routes/UserRoute.js";
import WalletRoute from "./routes/Wallet.js";
const app=express();
app.use(express.json());
app.use('/user',UserRoute)
app.use('/wallet',WalletRoute)
app.listen(3000);