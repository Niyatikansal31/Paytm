import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
const login=async(req,res)=>{
    try{
        const email=req.body.email;
        const password=req.body.password;

        if(!email || !password){
            return res.status(400).json({
                msg: "Please enter all the details!"
            })
        }
        const ExistingUser=await User.findOne({email: email.trim().toLowerCase()});
        const isMatch = await bcrypt.compare(
            password,
            ExistingUser.password
        );
        if(!isMatch){
            return res.status(400).json({
                msg: "Incorrect Password!"
            })
        }
        const jwtpassword="12345";
        var token = jwt.sign({
            id: ExistingUser._id,
            email: ExistingUser.email
        }, jwtpassword);
        res.status(200).json({
            token,
        });
    }catch(err){
        res.status(500).json({
            msg: "Error occured! Please try loging in again."
        })
    }
}
export default login