const UserModel = require("../models/user");
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const signup=async (req,res)=>{
try {
    const {name,email,password}=req.body;
    const user=await UserModel.findOne({email})
    if(user){
       return res.status(409).json({
  message:"User is Already exist so you can login"
        })
    }
    const userModel=new UserModel({name,email,password})
    userModel.paasword=await bcrypt.hash(password,10)
    await userModel.save();
    res.status(201).json({
        message:"Signup successfully",
        success:true
    })
} catch (error) {
  res.status(500).json({
        message:"Internal server error",
        success:false
    })  
}
}
const login=async (req,res)=>{
try {
    const {email,password}=req.body;
    const user=await UserModel.findOne({email})
    const errorMessage="Your email or password is wrong"
    if(!user){
       return res.status(409).json({
  message:errorMessage,success:false
        })
    }
   const isPassEqual=await bcrypt.compare(password,user.paasword)
   if(!isPassEqual){
     return res.status(409).json({
  message:errorMessage,success:false
        })
   }
   const jwtToken=jwt.sign(
    {email:user.email,_id:user._id},
    process.env.JWT_SECRET,
    {expiresIn:"24h"}
   )
    res.status(200).json({
        message:"login successfully",
        success:true,
        jwtToken,
        email,
        name:user.name
    })
} catch (error) {
  res.status(500).json({
        message:"Internal server error",
        success:false
    })  
}
}


module.exports={
    signup,
    login
}