const {
  createBlogService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
  deleteBlogService,
} = require("../services/blog.service.js");

// ⭐ Render Create Blog Form
exports.renderCreateBlog = (req, res) => {
  res.render("createBlog", { error: null });
};

// ⭐ Create Blog (handle POST)
exports.createBlog = async (req, res) => {
  try {
    await createBlogService(req.body);
    res.redirect("/blogs"); // redirect to all blogs after creating
  } catch (err) {
    res.render("createBlog", { error: err.message });
  }
};

// ⭐ Get All Blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await getAllBlogsService();
    res.render("allBlogs", { blogs });
  } catch (err) {
    res.send(err.message);
  }
};

// ⭐ Get Single Blog
exports.getBlogById = async (req, res) => {
  try {
    const blog = await getBlogByIdService(req.params.id);
    if (!blog) return res.send("Blog not found");
    res.render("singleBlog", { blog });
  } catch (err) {
    res.send(err.message);
  }
};

// ⭐ Render Edit Blog Form
exports.renderEditBlog = async (req, res) => {
  try {
    const blog = await getBlogByIdService(req.params.id);
    if (!blog) return res.send("Blog not found");
    res.render("editBlog", { blog, error: null });
  } catch (err) {
    res.send(err.message);
  }
};

// ⭐ Update Blog
exports.updateBlog = async (req, res) => {
  try {
    const updated = await updateBlogService(req.params.id, req.body);
    if (!updated) return res.send("Blog not found");
    res.redirect(`/blogs/${req.params.id}`);
  } catch (err) {
    const blog = await getBlogByIdService(req.params.id);
    res.render("editBlog", { blog, error: err.message });
  }
};

// ⭐ Delete Blog
exports.deleteBlog = async (req, res) => {
  try {
    const deleted = await deleteBlogService(req.params.id);
    if (!deleted) return res.send("Blog not found");
    res.redirect("/blogs");
  } catch (err) {
    res.send(err.message);
  }
};
