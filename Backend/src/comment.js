const express = require('express');
const Comment = require('./model/comment.js'); // use Comment, not comments
const requireAuth = require('./controller/protected.js');

const router = express.Router();

// GET /api/comments/:postId — all comments on a post, oldest first
router.get("/post/:postId/comment", requireAuth, async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .sort({ createdAt: 1 })
    .populate("author", "username avatar");
  res.json(comments);
});

// POST /api/comments/:postId — add a comment
router.post("/post/:postId/comment", requireAuth, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: "text is required" });

  const comment = await Comment.create({
    post: req.params.postId,
    author: req.user.id,
    text
  });
  const populated = await comment.populate("author", "username avatar");
  res.status(201).json(populated);
});

module.exports = router; // <-- CommonJS export
