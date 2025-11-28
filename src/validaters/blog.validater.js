const { z } = require("zod");

exports.blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  videoUrl: z.string().url("Invalid Video URL").optional(),
  category: z.string().optional(),
  thumbnail: z.string().optional(),
});
