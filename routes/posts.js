const express = require('express');
const router = express.Router();
const { readPosts, writePosts } = require('../storage');

// GET /api/posts
router.get('/', (req, res) => {
  let posts = readPosts();

  const { search, author, page, limit } = req.query;

  if (search) {
    posts = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }

  if (author) {
    posts = posts.filter(p => p.author.toLowerCase() === author.toLowerCase());
  }

  if (page || limit) {
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const start = (pageNum - 1) * limitNum;
    posts = posts.slice(start, start + limitNum);
  }

  res.status(200).json({ posts });
});

// GET /api/posts/:id
router.get('/:id', (req, res) => {
  const posts = readPosts();
  const post = posts.find(p => p.id === parseInt(req.params.id));

  if (!post) return res.status(404).json({ error: 'Post not found' });

  res.status(200).json(post);
});

// POST /api/posts
router.post('/', (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const posts = readPosts();

  const newPost = {
    id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
    title,
    content,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  posts.push(newPost);
  writePosts(posts);

  res.status(201).json(newPost);
});

// PUT /api/posts/:id
router.put('/:id', (req, res) => {
  const posts = readPosts();
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));

  if (index === -1) return res.status(404).json({ error: 'Post not found' });

  const { title, content, author } = req.body;

  posts[index] = {
    ...posts[index],
    ...(title && { title }),
    ...(content && { content }),
    ...(author && { author }),
    updatedAt: new Date().toISOString(),
  };

  writePosts(posts);

  res.status(200).json(posts[index]);
});

// DELETE /api/posts/:id
router.delete('/:id', (req, res) => {
  const posts = readPosts();
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));

  if (index === -1) return res.status(404).json({ error: 'Post not found' });

  posts.splice(index, 1);
  writePosts(posts);

  res.status(204).send();
});

module.exports = router;