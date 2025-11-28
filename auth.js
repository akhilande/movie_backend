const {verifyJwt} = require("./jwt")

const authMiddleWare = (req,res,next)=>{
    const bearerToken = req.headers["authorization"]
    const token = bearerToken && bearerToken.split(" ")[1]

    if(!token){
        res.json({message:"No Token Provided"})
    }

    const isauth = verifyJwt(token)
    if(!isauth){
        res.json({message:"Invalid Token Provided"})
    }

    req.user = isauth.id
    req.role = isauth.role
    next()
}

module.exports = authMiddleWare