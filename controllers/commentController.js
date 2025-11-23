const Comment = require("../models/Comment");

exports.createComment = async (req, res) => {
  try {
    const { user_id, post_id, content } = req.body;

    const comment = await Comment.create({
      user_id,
      post_id,
      content
    });

    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Error creating comment", error: err.message });
  }
};

exports.getCommentsForPost = async (req, res) => {
  try {
    const comments = await Comment.find({ post_id: req.params.postId })
      .populate("user_id", "username")
      .sort({ datePosted: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};