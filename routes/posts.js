// routes/posts.js
import express from "express";
import posts from "../models/posts.js"; 
import { authMiddleware } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// Route protégée : création d'un post
router.post("/", authMiddleware, (req, res) => {
  const { title, content } = req.body;
  const newPost = { id: Date.now(), title, content, author: req.user.email };
  posts.push(newPost);
  res.status(201).json({ message: "Post créé ", post: newPost });
});

// Route publique : liste des posts
router.get("/", (req, res) => {
  res.json(posts);
});

export default router;
