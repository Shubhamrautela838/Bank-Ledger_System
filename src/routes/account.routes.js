const express = require("express")

const {authMiddleware}= require("../middleware/auth.middleware")

const {createAccount}= require("../controllers/account.controller")

const{getUserAccountsController,getAccountBalanceController} = require("../controllers/account.controller")




const router= express.Router()


router.post("/",authMiddleware,createAccount)

router.get("/", authMiddleware, getUserAccountsController)


/**
 * - GET /api/accounts/balance/:accountId
 */
router.get("/balance/:accountId", authMiddleware, getAccountBalanceController)




module.exports= router
