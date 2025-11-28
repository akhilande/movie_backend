const express=require("express")
const movieRouter = express.Router()
const mongoose = require("mongoose")
const Movie = require("./movie_model")
const authMiddleWare = require("./auth")
const checkAccess = require("./checkAccess")

movieRouter.get("/list",authMiddleWare,checkAccess("admin","user"),async(req,res)=>{
    const list = await Movie.find()
    res.json(list)
})

movieRouter.post("/add",authMiddleWare,checkAccess("admin"),async(req,res)=>{
    const body = req.body
    const mv = new Movie(body)
    await mv.save()
    res.json({message:"Movie added Successfully"})
})

movieRouter.put("/update/:id",authMiddleWare,checkAccess("admin"),async(req,res)=>{
    const id = req.params.id
    const body = req.body 
    await Movie.findByIdAndUpdate(id,body)
    res.json({message:"Data Updated"})
})

movieRouter.patch("/updatelead",authMiddleWare,checkAccess("admin"),async(req,res)=>{
    const title = req.body.title
    await Movie.findOneAndUpdate({title:title},{$set:{lead:req.body.lead}})
    res.json({message:"Lead Updated"})
})

movieRouter.delete("/delete/:id",authMiddleWare,checkAccess("admin"),async(req,res)=>{
    await Movie.findByIdAndDelete(req.params.id)
    res.json({message:"Movie Deleted"})
})

module.exports = movieRouter