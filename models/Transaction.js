import mongoose  from "mongoose";

mongoose.connect(YOUR_MONGODB_URI);
const TransactionSchema=new mongoose.Schema({
    senderid: {
       type: String,
       required: true,
    },
    recieverid: {
       type: String,
       required: true,
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true
    }
},{
    timestamps: true
})

const paymentHistory=mongoose.model("Payment History",TransactionSchema)
export default paymentHistory;