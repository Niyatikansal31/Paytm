import mongoose  from "mongoose";

mongoose.connect("mongodb+srv://niyatikansal:August3108@cluster0.dpkkfjb.mongodb.net/Paytm");
const TransactionSchema=new mongoose.Schema({
    senderid: {
       type: String,
       required: true,
       unique: true 
    },
    recieverid: {
       type: String,
       required: true,
       unique: true 
    },
    amount: {
        type: Number,
        required: true
    }
},{
    timestamps: true
})

const paymentHistory=mongoose.model("Payment History",TransactionSchema)
export default paymentHistory;