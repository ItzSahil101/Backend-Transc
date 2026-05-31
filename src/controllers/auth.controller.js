const userModel = require("../models/user.model");
const emailService = require("../services/email.services");
const jwt = require("jsonwebtoken");

async function userRegisterController(req, res){
    const {email, password, name} = req.body;

    const isExists = await userModel.findOne({
        email: email
    })

    if (isExists){
        return res.status(422).json({
            message: "user already exists with this email...!!",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email, password, name
    })

    const token = jwt.sign({userId: user._id}, process.env.JWT_KEY, {expiresIn: "3d"})
    
    res.cookie("token", token)
    res.status(201).json({
        user:{
            _id: user._id,
            email: user.email,
            name: user.name
        }, token
    })

    await emailService.sendRegistrationEmail(user.email, user.name)

}

async function userLoginController(req,res){
     const {email, password} = req.body;

     const user = await userModel.findOne({email}).select("+password")

     if (!user){
        return res.status(401).json({
            message: "Email or Password is invalid"
        })
     }

     const isValidPass = await user.comparePassword(password)

     if(!isValidPass){
        return res.status(401).json({
            message: "Email or Password is invalid"
        })
     }

     const token = jwt.sign({userId: user._id}, process.env.JWT_KEY, {expiresIn: "3d"})
    
    res.cookie("token", token)
    res.status(200).json({
        user:{
            _id: user._id,
            email: user.email,
            name: user.name
        }, token
    })


}

module.exports = {
    userRegisterController,
    userLoginController
}