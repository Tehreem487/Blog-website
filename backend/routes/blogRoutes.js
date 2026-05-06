import express from "express";
import {
  getBlogs,
  createBlog,
  deleteBlog,
  updateBlog,
  getBlogById,
} from "../controllers/blogController.js";

const router = express.Router();

// GET all blogs
router.get("/", getBlogs);

// CREATE blog
router.post("/", createBlog);

// GET single blog
router.get("/:id", getBlogById);

// UPDATE blog
router.put("/:id", updateBlog);

// DELETE blog
router.delete("/:id", deleteBlog);

export default router;