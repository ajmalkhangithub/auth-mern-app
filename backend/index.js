const express = require("express")
const app=express()
const cors=require('cors')
const AuthRouter = require('./routes/AuthRouter')
const bodyParser=require('body-parser')
require('dotenv').config()
require('./models/db')
const PORT=process.env.PORT || 5000


app.use(bodyParser.json())
app.use(cors())
app.use('/auth',AuthRouter)
app.listen(PORT,()=>{
console.log(`Server is running on PORT ${PORT}`)
})