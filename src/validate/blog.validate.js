const { z } = require("zod");

const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  videoUrl: z.string().url("Invalid video URL").optional(),
  thumbnail: z.string().optional(),
  category: z.string().optional(),
});

module.exports = blogSchema;
