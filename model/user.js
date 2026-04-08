const { required } = require('joi');
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullname:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password:{
        type: String,
        required: true,
        trim: true
    }, 
    isVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      default: "student",
    },
    otp: {
      type: String,
      trim: true,
      default: () => {
        return Math.round(Math.random() * 1e6)
          .toString()
          .padStart(6, "0");
      },
    },
})

const userModel = mongoose.model('student', userSchema)

module.exports = userModel;