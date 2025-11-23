const express = require("express");
const router = express.Router();
const likeController = require("../controllers/likeController");

router.post("/", likeController.likePost);
router.get("/post/:postId", likeController.getLikesForPost);

module.exports = router;