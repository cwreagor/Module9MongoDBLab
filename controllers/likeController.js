const Like = require("../models/Like");

exports.likePost = async (req, res) => {
  try {
    const { user_id, post_id } = req.body;

    const like = await Like.create({ user_id, post_id });
    res.status(201).json(like);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "User already liked this post" });
    }
    console.error(err);
    res.status(400).json({ message: "Error liking post", error: err.message });
  }
};

exports.getLikesForPost = async (req, res) => {
  try {
    const count = await Like.countDocuments({ post_id: req.params.postId });
    res.json({ post_id: req.params.postId, likes: count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching likes" });
  }
};