import mongoose from "mongoose"
mongoose.connect("mongodb+srv://niyatikansal:August3108@cluster0.dpkkfjb.mongodb.net/Paytm")
const UserSchema=new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            maxLength: 45,
        },
        password: {
            type: String,
            required: true
        },
        email: {
            type: String,
            unique: true
        }
    },
    {
        timestamps: true
    }
)

const User=mongoose.model("User",UserSchema);
export default User;