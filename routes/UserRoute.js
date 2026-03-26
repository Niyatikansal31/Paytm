import express from "express";
import AlreadyExists from "../middlewares/AlreadyExists.js";
import Checker from "../middlewares/Checker.js";
import signup from "../controllers/signup.js";
import login from "../controllers/login.js";
import filter from "../controllers/filter.js";
const router=express.Router();


router.post('/signup',AlreadyExists,signup)
router.post('/login',Checker,login)
router.get('/',filter)

const UserRoute=router
export default UserRoute;