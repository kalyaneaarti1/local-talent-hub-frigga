const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Function
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // URL किंवा body मधील role तपासा
    const isArtistRoute = req.originalUrl ? req.originalUrl.includes('register-artist') : false;
    const userRole = role || (isArtistRoute ? 'artist' : 'user');

    user = new User({
      name,
      email,
      password: hashedPassword,
      role: userRole
    });

    await user.save();
    return res.status(201).json({ message: 'Registered successfully' });
  } catch (error) {
    console.error('Backend Register Error:', error);
    return res.status(500).json({ message: 'Server Error: ' + error.message });
  }
};

// Login Function
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// 👈 दोन्ही फंक्शन्स इथे Export करणे अनिवार्य आहे
module.exports = {
  register,
  login
};