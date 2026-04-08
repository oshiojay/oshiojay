const userModel = require('../model/user')
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")
exports.createUser = async (req, res) => {

    try {
        const {fullname, email, password} = req.body

        if(password.length<2){
         return res.status(400).json({
    message:"Password too short"
})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            fullname,
            email:email.trim().toLowerCase(),
            password: hashedPassword
        })
         await newUser.save()
        res.status(201).json({
            message: "User created",
            data: newUser
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: "Something went wrong"
        })
    }
}

exports.login=async (req, res) => {
   try {
    const{ email,password} = req.body
    console.log(email)

    const checkEmail = await userModel.findOne({email:email.trim().toLowerCase()})

    if(!checkEmail){
     return   res.status(404).json({
        message:"Invalid 3Credentials"
       })
    }

    const checkPassword = bcrypt.compare(password,checkEmail.password)

    if(!checkPassword){
       return  res.status(404).json({
        message: "Invalid  3 Credentials"
    })
    }
const token = jwt.sign({myId:checkEmail._id},"osho",{expiresIn:"1hr"})

res.status(200).json({
    message:token,
    role:checkEmail.role
})




   } catch (error) {
    console.log(error.message)
     res.status(500).json({
        message: "Something went wrong"
    })
   }
}

exports.getUsers=async (req,res)=>{
    console.log("Wetin dey do you")
    try {
        
        const id = req.params.id

        const user = await userModel.findById(id)

        if(!user){
            return res.status(404).json({
                message:"User not found"
            })
        }

        res.status(200).json({
            message:"User Succesfully retrieved",
            data:user
        })
        
    } catch (error) {
        
      console.log(error.message)
     res.status(500).json({
        message: "Something went wrong"
    })
   }
}


exports.getAllverified =async(req,res)=>{
    try {

        const allStudent = await userModel.find()
     if(allStudent.length<1){
        res.status(400).json({
            message:"Students not found"
        })
     }
     res.status(200).json({
        message:"All users retrieved",
        data:allStudent
     })

        
    } catch (error) {
        
     console.log(error.message)
     res.status(500).json({
        message: "Something went wrong"
    })
   }
}