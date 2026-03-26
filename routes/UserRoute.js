import express from "express";
import User from "./../models/User.js"
import AlreadyExists from "../middlewares/AlreadyExists.js";
import bcrypt from "bcryptjs";
import Checker from "../middlewares/Checker.js";
import jwt from "jsonwebtoken"
import wallet from "../models/Wallet.js";
const router=express.Router();


router.post('/signup',AlreadyExists,async (req,res)=>{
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
})


router.post('/login',Checker,async (req,res)=>{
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
})

router.get('/',async (req,res)=>{
    const name=req.query.filter;
    const results = await User.find({
        name: { $regex: name, $options: "i" }
    },{ _id: 1, name: 1, email: 1 });
    res.status(201).send({
        results
    })
})

const UserRoute=router
export default UserRoute;