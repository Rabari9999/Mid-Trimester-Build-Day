const express = require('express');
const dotenv = require('dotenv')
const app = express()
const connect = require('./connection.js')
dotenv.config()
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.routes.js')


connect();

app.use(express.json())
app.use(cookieParser())


app.use('/api/auth', authRouter)


app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
})