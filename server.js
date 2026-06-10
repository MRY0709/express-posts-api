console.log("Server file loaded");
const express = require("express");

const app = express();
const PORT = 5000;

const posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is the first post.",
  },
  {
    id: 2,
    title: "Second Post",
    content: "This is the second post.",
  },
  {
    id: 3,
    title: "Third Post",
    content: "This is the third post.",
  },
];

// GET all posts
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// GET post by ID
app.get("/api/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  res.json(post);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
