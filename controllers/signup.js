import bcrypt from "bcryptjs";
import User from "../models/User.js";
import wallet from "../models/Wallet.js";
const signup=async(req,res)=>{
    try{
        const email=req.body.email;
        const password=req.body.password;
        const name=req.body.name;
    
        if(!name || !password || !email){
            return res.status(400).json({
                msg: "Please enter all the details!"
            })
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser=new User({
            name: name,
            email: email,
            password: hashedPassword
        })
    
        await newUser.save();
    
        const newWallet=new wallet({
            userid: newUser._id,
            balance: 1000
        })
        await newWallet.save();
            
        res.status(201).json({
            msg: "Registered sucessfully!"
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            msg: "Error occured! Please try signing in again."
        })
    }
}
export default signup