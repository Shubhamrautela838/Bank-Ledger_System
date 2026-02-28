const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

const emailService = require("../services/email.service")
const tokenBlackListModel = require("../models/blackList.model")



const userRegisterController = async(req,res)=>{
    try {
        const {email,name,password}=req.body;
        if(!email || !name || !password){
            res.status(400).json({success:false,message:"please provide all the required details"})
        }

        const existingUser= await userModel.findOne({email})
        if(existingUser){
            return res.status(400).json({success:false,message:"User already exists"})
        }
        const user= await userModel.create({
            email,
            name,
            password
        })

        const token= jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})

        res.cookie("token",token)
        
        res.status(200).json({success:true,message:"user register successfully",user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },
        token
    })
     await emailService.sendRegistrationEmail(user.email,user.name)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:"Internal server error"})
    }
}

const userLoginController = async(req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            res.status(400).json({success:false,message:"please provide all the required details"})
        }

        const user= await userModel.findOne({email}).select("+password")
        if(!user){
            return res.status(400).json({success:false,message:"User not found"})
        }
      
       const isValidPassword = await user.comparePassword(password)

    if (!isValidPassword) {
        return res.status(401).json({
            message: "Email or password is INVALID"
        })
    }

        const token= jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})

        res.cookie("token",token)
        
        res.status(200).json({success:true,message:"user login successfully",user:{
            _id:user._id,
            email:user.email,
            name:user.name
        }})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:"Internal server error"})
    }
}


async function userLogoutController(req,res){
    const token= req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(400).json({
            message:"User logout successfully"
        })
    }
    

    await tokenBlackListModel.create({
        token:token
    })
    res.clearCookie("token","")

    res.status(200).json({
        message:"User logged out successfully"
    })
}

module.exports= {
    userRegisterController,
    userLoginController,
    userLogoutController
}