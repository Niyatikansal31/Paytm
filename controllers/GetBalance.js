import wallet from "../models/Wallet.js";

const GetBalance=async(req,res)=>{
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
}

export default GetBalance;

