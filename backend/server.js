require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));
app.use(express.json());

// Simple in-memory database
const data = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ],
  posts: [
    { id: 1, title: 'First Post', content: 'Hello World', userId: 1 },
    { id: 2, title: 'Second Post', content: 'Learning Deployment', userId: 2 }
  ]
};

// Routes

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Full Stack Application Backend',
    version: '1.0.0',
    environment: NODE_ENV,
    status: 'running'
  });
});

// Welcome endpoint
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from Backend! 🎉 Your frontend successfully connected to the backend.',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

// Get all users
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: data.users
  });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = data.users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    res.json({ success: true, data: user });
  } else {
    res.status(404).json({ success: false, message: 'User not found' });
  }
});

// Get all posts
app.get('/api/posts', (req, res) => {
  res.json({
    success: true,
    data: data.posts
  });
});

// Create a new post
app.post('/api/posts', (req, res) => {
  const { title, content, userId } = req.body;
  
  if (!title || !content || !userId) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: title, content, userId'
    });
  }

  const newPost = {
    id: data.posts.length + 1,
    title,
    content,
    userId
  };
  
  data.posts.push(newPost);
  
  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: newPost
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    environment: NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on port ${PORT}`);
  console.log(`📍 API endpoint: http://localhost:${PORT}`);
  console.log(`✅ CORS enabled for: ${FRONTEND_URL}`);
});
