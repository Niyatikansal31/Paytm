import mongoose from "mongoose"
mongoose.connect(YOUR_MONGODB_URI)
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