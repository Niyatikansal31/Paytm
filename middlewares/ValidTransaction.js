import User from "../models/User.js";
import wallet from "../models/Wallet.js";
import loggedIn from "./LoggedIn.js";

const ValidTransaction=async(req,res,next)=>{
    try{
        const senderid=req.user.id;
        const recieverid=req.body.to;
        const amount=req.body.amount;

        const sender=await User.findOne({_id: senderid});
        const reciever=await User.findOne({_id: recieverid});

        if(!sender || !reciever){
            return res.status(400).json({
                msg: "Invalid sender or reciever"
            })
        }
        if(senderid===recieverid){
            return res.status(400).json({
                msg: "You can't send money to yourself"
            })
        }
        if(amount<=0){
            return res.status(400).json({
                msg: "Enter a valid amount"
            })
        }

        const senderWallet=await wallet.findOne({userid: senderid});
        if(senderWallet.balance<amount){
            return res.status(400).json({
                msg: "You don't have sufficient balance!"
            })
        }

        next();
    }catch(err){
        res.status(400).json({
            msg: "Transaction failed! Enter a valid reciever"
        })
    }
    
}

export default ValidTransaction;