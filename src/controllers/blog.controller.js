const {
  createBlogService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
  deleteBlogService,
} = require("../services/blog.services");

// ==========================
// CREATE BLOG
// ==========================
const createBlog = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.thumbnail = req.file.path;

    await createBlogService(data);
    res.redirect("/blogs"); // redirect to all blogs page
  } catch (err) {
    console.error(err);
    res.status(500).render("create", { error: err.message });
  }
};

// ==========================
// GET ALL BLOGS
// ==========================
// GET ALL BLOGS
const getAllBlogs = async (req, res) => {
  try {
    let blogs = await getAllBlogsService();

    // Get search query from URL
    const search = req.query.search || "";

    // Filter blogs if search is provided
    if (search) {
      blogs = blogs.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return res.render("index", {
      blogs,
      search, // pass to EJS
    });

  } catch (err) {
    console.error(err);
    return res.status(500).render("index", { blogs: [], search: "", error: err.message });
  }
};


// ==========================
// GET SINGLE BLOG
// ==========================
const getSingleBlog = async (req, res) => {
  try {
    const blog = await getBlogByIdService(req.params.id);
    if (!blog) return res.status(404).render("index", { blogs: [], error: "Blog not found" });

    res.render("single", { blog });
  } catch (err) {
    console.error(err);
    res.status(500).render("index", { blogs: [], error: err.message });
  }
};

// ==========================
// UPDATE BLOG
// ==========================
const updateBlog = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.thumbnail = req.file.path;

    const blog = await updateBlogService(req.params.id, data);
    if (!blog) return res.status(404).render("edit", { blog: {}, error: "Blog not found" });

    res.redirect("/api/blog");
  } catch (err) {
    console.error(err);
    res.status(500).render("edit", { blog: req.body, error: err.message });
  }
};

// ==========================
// DELETE BLOG
// ==========================
const deleteBlog = async (req, res) => {
  try {
    const blog = await deleteBlogService(req.params.id);
    if (!blog) return res.status(404).render("index", { blogs: [], error: "Blog not found" });

    res.redirect("/api/blog");
  } catch (err) {
    console.error(err);
    res.status(500).render("index", { blogs: [], error: err.message });
  }
};

// ==========================
// EXPORT
// ==========================
module.exports = {
  createBlog,
  getAllBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
};
