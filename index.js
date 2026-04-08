require('dotenv').config()
require('./config/database')
require('./model/user')
const express = require('express')

const PORT = process.env.PORT

const userRouter = require('./routes/userRouter')
const subjectRouter = require('./routes/subjectRouter')
const app = express()

app.use(express.json())



app.use("/api/v1/user",userRouter)
app.use("/api/v1/subject",subjectRouter)


app.listen(PORT, () => {
    console.log(`server is running on port: ${PORT}`)
}) 
