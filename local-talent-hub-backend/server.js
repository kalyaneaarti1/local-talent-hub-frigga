const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db.js');

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Malformed JSON Body Handler (400 Bad Request)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload provided.',
    });
  }
  next(err);
});

// Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Local Talent Hub API is running smoothly',
  });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/artists', require('./routes/artistRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

// 404 Route Not Found Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// Centralized Error-Handling Middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages,
    });
  }

  // Mongoose Invalid ObjectId Error
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ID format: ${err.value}`,
    });
  }

  // Duplicate Key Error (e.g., email already exists)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate field value entered. Record already exists.',
    });
  }

  // Default 500 Server Error
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));