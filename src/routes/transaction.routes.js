const {Router} = require('express');
const { createTransaction,createInitialFundsTransaction} = require("../controllers/transaction.controller")
const {authMiddleware,authSystemUserMiddleware}= require('../middleware/auth.middleware');


const transactionRoutes= Router();

transactionRoutes.post("/",authMiddleware,createTransaction)
transactionRoutes.post("/system/initial-funds", authSystemUserMiddleware, createInitialFundsTransaction)


module.exports= transactionRoutes