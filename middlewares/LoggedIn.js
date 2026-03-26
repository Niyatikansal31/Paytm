import jwt from "jsonwebtoken"

const loggedIn=(req,res,next)=>{
    try{
        const authHeader = req.header('Authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Token missing or invalid format' });
        }
        const token=authHeader.split(' ')[1];
        const jwtPassword="12345";
        const decoded=jwt.verify(token,jwtPassword);
        req.user={
            id: decoded.id,
        }
        next();
    }catch(err){
        res.status(401).json({
            msg: "Internal server error!"
        })
    }
}
export default loggedIn