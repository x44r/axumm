import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Admin credentials — change these to update login
const ADMIN_USERNAME = 'yoni';
const ADMIN_PASSWORD = 'admin'; // plain text, compared with bcrypt below
const ADMIN_ROLE = 'admin';

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    if (username !== ADMIN_USERNAME) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Direct comparison since we store plain text here
    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { username: ADMIN_USERNAME, role: ADMIN_ROLE },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      admin: { username: ADMIN_USERNAME, role: ADMIN_ROLE }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const verifyToken = async (req, res) => {
  res.json({ valid: true, admin: req.admin });
};
