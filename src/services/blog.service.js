const Blog = require("../models/Blog.model.js");

// Create Blog
const createBlogService = async (data) => {
  return await Blog.create(data);
};

// Get All Blogs
const getAllBlogsService = async () => {
  return await Blog.find().sort({ createdAt: -1 });
};

// Get Single Blog
const getBlogByIdService = async (id) => {
  return await Blog.findById(id);
};

// Update Blog
const updateBlogService = async (id, data) => {
  return await Blog.findByIdAndUpdate(id, data, { new: true });
};

// Delete Blog
const deleteBlogService = async (id) => {
  return await Blog.findByIdAndDelete(id);
};

module.exports ={
  createBlogService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
deleteBlogService

}
