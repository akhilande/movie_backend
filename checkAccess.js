function checkAccess(...roles){
    return function(req,res,next){
        const userRole = req.role 
        if(roles.includes(userRole)){
            next()
        }else{
            res.json({message:"Forbidden Access user cannnot access it."})
        }
    }
}

module.exports = checkAccess