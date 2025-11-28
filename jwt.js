const jwt = require("jsonwebtoken")
require("dotenv").config()
const JWT_SECRET = process.env.JWT_SECRET

function signJwt(payload){
    return jwt.sign(payload,JWT_SECRET,{algorithm:"HS256",expiresIn:"2h"})
}

function verifyJwt(token){
    try{
        return jwt.verify(token,JWT_SECRET)
    }catch(err){
        console.error("Verification Failed",err)
        return null
    }
}

module.exports = {signJwt,verifyJwt}