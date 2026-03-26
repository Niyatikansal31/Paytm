import paymentHistory from "../models/Transaction.js";
import wallet from "../models/Wallet.js";
import mongoose from "mongoose";

const transaction=async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const senderid = req.user.id;
        const recieverid = req.body.to;
        const amount = req.body.amount;

        const record = new paymentHistory({
            senderid,
            recieverid,
            amount,
            status: "pending"
        });

        await record.save({ session });

        const transactionId = record._id;

        const senderWallet = await wallet.findOne(
            { userid: senderid },
            null,
            { session }
        );

        if (senderWallet.balance < amount) {
            throw new Error("Insufficient balance");
        }

        await wallet.updateOne(
            { userid: senderid },
            { $inc: { balance: -amount } },
            { session }
        );

        await wallet.updateOne(
            { userid: recieverid },
            { $inc: { balance: amount } },
            { session }
        );

        await paymentHistory.updateOne(
            { _id: transactionId },
            { $set: { status: "success" } },
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        res.json({
            msg: "Transaction Completed!"
        });

    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        console.log(err);
        res.status(500).json({
            msg: "Transaction Failed"
        });
    }
}

export default transaction;