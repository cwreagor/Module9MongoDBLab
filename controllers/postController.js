const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const { user_id, title, description, image } = req.body;

    const post = await Post.create({
      user_id,
      title,
      description,
      image
    });

    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Error creating post", error: err.message });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user_id", "username email")
      .sort({ datePosted: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Error fetching posts" });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("user_id", "username email");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Error fetching post" });
  }
};