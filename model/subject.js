const mongoose = require('mongoose')

const subjectSchema = new mongoose.Schema({
    courseName:{
        type: String,
        required: true,
        trim: true,
        unique:true
    },
   courseTitle:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    courseCode:{
        type: String,
        required: true,
        trim: true
    }, 
    courseUnit: {
      type: Number,
    },

student:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"student"
    
} 
  
    
})

const subjectModel = mongoose.model('subjects', subjectSchema)

module.exports = subjectModel;