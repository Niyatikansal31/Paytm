import express from "express"
import loggedIn from "../middlewares/LoggedIn.js";
import wallet from "../models/Wallet.js";
import ValidTransaction from "../middlewares/ValidTransaction.js";
import mongoose from "mongoose";
import paymentHistory from "../models/Transaction.js";
const router=express.Router();

router.get('/balance',loggedIn,async(req,res)=>{
    try{
        const userid=req.user.id;
        const AccHolder=await wallet.findOne({userid: userid});
        res.status(201).json({
            balance: AccHolder.balance
        })
    }catch(err){
        res.status(500).json({
            msg: "Please Try Again!"
        })
    }
})

router.post('/transfer',loggedIn,ValidTransaction,async (req,res)=>{
    const session=await mongoose.startSession();
    session.startTransaction();
    try{
        const senderid=req.user.id;
        const recieverid=req.body.to;
        const amount=req.body.amount;
        
        await wallet.updateOne(
            { userid: senderid },
            { $inc: { balance: -amount } },
            {session}  
        );

        await wallet.updateOne(
            { userid: recieverid },
            { $inc: { balance: amount } },
            {session}   
        );

        await session.commitTransaction();
        session.endSession();

        const record= new paymentHistory({
            senderid: senderid,
            recieverid: recieverid,
            amount: amount
        })
        await record.save();

        res.json({
            msg: "Transaction Completed!"
        })
    }catch(err){
        await session.abortTransaction();
        session.endSession()

        res.status(500).json({
            msg: "Transaction Failed"
        })
    }
})

const WalletRoute=router
export default WalletRoute