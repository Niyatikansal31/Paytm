import mongoose from "mongoose"
import { number } from "zod"
mongoose.connect("mongodb+srv://niyatikansal:August3108@cluster0.dpkkfjb.mongodb.net/Paytm")

const WalletSchema=new mongoose.Schema({
    userid: {
        type: String,
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
},
{
    timestamps: true
})

const wallet=mongoose.model("wallet",WalletSchema)
export default wallet;