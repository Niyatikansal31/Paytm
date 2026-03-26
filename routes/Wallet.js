import express from "express"
import loggedIn from "../middlewares/LoggedIn.js";
import ValidTransaction from "../middlewares/ValidTransaction.js";
import GetBalance from "../controllers/GetBalance.js";
import transaction from "../controllers/transaction.js";
const router=express.Router();

router.get('/balance',loggedIn,GetBalance)
router.post('/transfer', loggedIn, ValidTransaction, transaction);
const WalletRoute=router
export default WalletRoute