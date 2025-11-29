const express = require("express");
const blogSchema = require("../validate/blog.validate.js");
const { validate } = require("../middlewares/validate.middleware.js");
const upload = require("../middlewares/upload.middleare.js");

const {
  createBlog,
  getAllBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blog.controller.js");

const router = express.Router();

// ==========================
// RENDER PAGES (EJS)
// ==========================
router.get("/", getAllBlogs);              // Show all blogs
router.get("/create", (req, res) => res.render("create")); // Create blog form
router.get("/edit/:id", getSingleBlog);   // Edit blog form (render single blog)

// ==========================
// API ACTIONS
// ==========================
router.post("/", upload.single("thumbnail"), validate(blogSchema), createBlog); // Create
router.post("/delete/:id", deleteBlog); // Delete via POST from form
router.post("/update/:id", upload.single("thumbnail"), validate(blogSchema), updateBlog); // Update via POST from form

router.get("/:id", getSingleBlog); // Read single blog

module.exports = router;
