const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: String,
  author: String,
  videoUrl: String,
  thumbnail: String,
  category: String,
});

const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;
