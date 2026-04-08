const jwt = require("jsonwebtoken")

exports.auth =(req,res,next)=>{
    try {
const token = req.headers.authorization.split(" ")[1]

jwt.verify(token,"osho",(req,offozor)=>{
    if(req){
        console.log(princewill.message)
        res.status(400).json({
            message:"Someting went wrong"
        })
    }
  req.realOwner=offozor
  next()
})

        
    } catch (error) {
        res.status(500).json({
            message:"Something went wrong"
        })
    }
}