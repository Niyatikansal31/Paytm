import User from "../models/User.js"
const Checker = async (req, res, next) => {
    try {
        const email = req.body.email;

        if (!email) {
            return res.status(400).json({
                msg: "Please enter a valid email!"
            });
        }

        const existingUser = await User.findOne({email: email.trim().toLowerCase()});

        if (!existingUser) {
            return res.status(409).json({
                msg: "User does not exists. Try signing up!"
            });
        }

        next();
    } catch (err) {
        return res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export default Checker;