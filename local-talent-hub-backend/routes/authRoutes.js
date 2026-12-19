const express = require('express');
const router = express.Router();

// Controller मधून फंक्शन्स Import करा
const { register, login } = require('../controllers/authController');

// Routes व्याख्या
router.post('/register', register);
router.post('/register-artist', register);
router.post('/login', login);

module.exports = router;