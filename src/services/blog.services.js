const Blog = require("../models/Blog.model");

// ==========================
// CREATE BLOG
// ==========================
const createBlogService = async (data) => {
  return await Blog.create(data);
};


// ==========================
// GET ALL BLOGS
// ==========================
const getAllBlogsService = async () => {
  return await Blog.find().sort({ createdAt: -1 });
};


// ==========================
// GET SINGLE BLOG BY ID
// ==========================
const getBlogByIdService = async (id) => {
  return await Blog.findById(id);
};


// ==========================
// UPDATE BLOG
// ==========================
const updateBlogService = async (id, data) => {
  return await Blog.findByIdAndUpdate(id, data, { new: true });
};


// ==========================
// DELETE BLOG
// ==========================
const deleteBlogService = async (id) => {
  return await Blog.findByIdAndDelete(id);
};



// ==========================
// EXPORT
// ==========================
module.exports = {
  createBlogService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
  deleteBlogService,
};
