import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// @route POST /api/users/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });

    const isMatch = password === user.password; // 🔒 Replace with bcrypt if needed
    if (!isMatch) return res.status(400).json({ message: 'Wrong password' });

    // 👇 Record the login attempt
    user.logins.push({ ip: req.ip });
    await user.save();

    res.status(200).json({ message: 'Login successful', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
