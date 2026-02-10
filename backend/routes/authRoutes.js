const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import the User model
const jwt = require('jsonwebtoken'); // Import jsonwebtoken
const dotenv = require('dotenv');

dotenv.config();

// We need a "secret" to sign our tokens.
// !!IMPORTANT!! Add this to a .env file later, don't keep it in the code
const JWT_SECRET = process.env.JWT_SECRET || "a-very-bad-secret-key"; 

// === POST /api/auth/register ===
// (Register a new user)
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Check if user already exists
    let user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // 2. If not, create new user
    user = new User({
      username,
      password,
    });

    // 3. The 'pre-save' hook in User.js will hash the password
    await user.save();

    // 4. Registration is successful
    res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// === POST /api/auth/login ===
// (Log in an existing user)
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 2. Check if password is correct
    // We use the comparePassword method we created in User.js
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 3. Password is correct. Create a JSON Web Token (JWT)
    const payload = {
      user: {
        id: user.id, // This is the user's MongoDB _id
        username: user.username
      },
    };

    // 4. Sign the token with our secret and send it to the client
    jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' }, // Token expires in 1 hour
      (err, token) => {
        if (err) throw err;
        res.json({ token, message: "Login successful" }); // Send the token
      }
    );

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

module.exports = router;