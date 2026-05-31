const express = require("express");

const Comment = require("../models/Comment");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({
      postId: req.params.postId,
    }).populate("userId", "username");

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const comment = await Comment.create({
      postId: req.body.postId,
      userId: req.user.id,
      comment: req.body.comment,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;
