const express = require("express");
const router = express.Router();
const blogRouter = require("../routes/blog.route.js")


router.use("/blog",blogRouter)

module.exports = router