const express=require("express")
const app=express()
require("dotenv").config()
const mongoose = require("mongoose")
const movieRouter = require("./movie_router")
const userRouter = require("./user_router")

app.use(express.json())
const port = process.env.PORT || 30001
mongoose.connect("mongodb://localhost:27017/movies_DB").then(async()=>{
    console.log("Mongo DB Connected")
}).catch((err)=>{
    console.log("Error in connection",err)
})
app.use("/movies",movieRouter)
app.use("/users",userRouter)
app.listen(port,()=>{
    console.log(`The server is running on http://localhost:${port}`)
})