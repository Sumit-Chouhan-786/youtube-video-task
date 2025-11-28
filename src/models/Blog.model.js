const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    title:String,
    author:String,
    videoUrl:String,
    category:String,
    thumbnail:String,
},{
    timestamps:true
})

const Blog = mongoose.model("Blog",userSchema)
module.exports = Blog