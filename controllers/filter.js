import User from "../models/User.js";

const filter=async(req,res)=>{
    try{
        const name=req.query.filter;
        if(!name){
            return res.status(400).json({
                msg: "Search query required"
            })
        }
        const results = await User.find({
            name: { $regex: name, $options: "i" }
        },{ _id: 1, name: 1, email: 1 });
        res.status(200).send({
            results
        })
    }catch(err){
        res.status(500).json({
            msg: "Error occured!"
        })
    }
}

export default filter