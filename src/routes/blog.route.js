const express = require("express");
const router = express.Router();

const {
  renderCreateBlog,
  createBlog,
  getAllBlogs,
  getBlogById,
  renderEditBlog,
  updateBlog,
  deleteBlog
} = require("../controllers/blog.controller");
const { blogSchema, validate } = require("../middlewares/middleware.validate.js");

// Render Create Blog Form
router.get("/create", renderCreateBlog);

// Handle Create Blog POST
router.post("/create", validate(blogSchema), createBlog);

// All Blogs
router.get("/", getAllBlogs);

// Single Blog
router.get("/:id", getBlogById);

// Render Edit Form
router.get("/:id/edit", renderEditBlog);

// Update Blog
router.post("/:id/edit", validate(blogSchema), updateBlog); 

// Delete Blog
router.post("/:id/delete", deleteBlog); 

module.exports = router;
