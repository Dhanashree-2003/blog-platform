const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const auth = require("../middleware/authMiddleware");

// CREATE POST
router.post("/", auth, async (req, res) => {
  console.log(req.user);

  try {
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user.id,
    });

    res.status(201).json(post);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// GET ALL POSTS
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "username");

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// UPDATE POST
router.put("/:id", auth, async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        content: req.body.content,
      },
      {
        new: true,
      },
    );

    res.json(updatedPost);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// DELETE POST
router.delete("/:id", auth, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);

    res.json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;
