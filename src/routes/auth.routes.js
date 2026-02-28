const express= require("express")
const {userRegisterController} = require("../controllers/auth.controller")
const {userLoginController,userLogoutController} = require("../controllers/auth.controller")
const { authMiddleware } = require("../middleware/auth.middleware")

const router = express.Router()

router.post("/register",userRegisterController)
router.get("/login",userLoginController)


router.post("/logout", userLogoutController)


module.exports=router