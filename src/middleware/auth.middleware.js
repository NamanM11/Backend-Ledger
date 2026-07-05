const userModel = require("../models/user.models")
const jwt = require("jsonwebtoken")

async function authMiddleware(req, res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message: "Unauthorized Access, token is missing"
        })
    }

    
    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }


    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)     //if  token got verified , it will return the data we have given token during token creation. ( in our casewe have given only user._id, therefore we will get user._id in decoded -> check at auth.controller)

        const user = await userModel.findById(decoded.userId)
        
        req.user = user

        return next()

    }catch(err){
        return res.status(401).json({
            message: "Unauthorized Access, token is invalid "
        })
    }
}

async function authSystemUserMiddleware(req, res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if(!token){
        return res.status(401).json({
            message: "Unautorized access, token is missing"
        })   
    }

    
    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }


    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.userId).select("+systemUser")

        if(!user.systemUser){
            return res.status(403).json({
                message: " Forbodden access, not a system user"
            })

        }

        req.user =user

        return next()
    }
    catch(err){
        return res.status(401).json({
            message: "Unauthized access, token is invalid"
        })
    }

}

module.exports = {
    authMiddleware,
    authSystemUserMiddleware  
}