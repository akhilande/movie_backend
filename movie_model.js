const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
    title:{type:String},
    lead:{type:String},
    director:{type:String},
    year:{type:String}
})

const user = mongoose.model("movie",movieSchema)

module.exports = user