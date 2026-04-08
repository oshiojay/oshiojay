const subjectModel = require('../model/subject')

exports.createSubject = async (req, res) => {
    try {
        const {courseName, courseTitle, courseCode, courseUnit} = req.body
        const userId = req.realOwner.myId
        const newSubject = new subjectModel({
            courseName, courseTitle, courseCode, courseUnit, student:userId
        })
        await newSubject.save()
        res.status(201).json({
            message: 'Subject created',
            data: newSubject
        })
    } catch (error) {        
        if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0]

            return res.status(400).json({
                success: false,
                message: `${field} already exists`
            })
        }
        res.status(500).json({
            success: false,
            message: error.message || "Something went wrong"
        })
    }
}