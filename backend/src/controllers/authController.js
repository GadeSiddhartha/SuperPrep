const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, experienceLevel, targetRole } = req.body;

    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) {
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, experience_level, target_role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, experienceLevel || 'fresher', targetRole || null]
    );

    const userId = result.insertId;

    // Create initial daily goal
    await pool.execute(
      'INSERT INTO daily_goals (user_id, goal_date) VALUES (?, CURDATE()) ON DUPLICATE KEY UPDATE user_id=user_id',
      [userId]
    );

    const user = { id: userId, name, email, experience_level: experienceLevel || 'fresher' };
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to SuperPrep 🚀',
      token,
      user,
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.execute(
      'SELECT id, name, email, password, experience_level, target_role, avatar FROM users WHERE email = ?',
      [email]
    );

    if (!rows.length) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const token = generateToken(user);
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: `Welcome back, ${user.name}! 👋`,
      token,
      user: userWithoutPassword,
    });
  } catch (err) {
    next(err);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT u.id, u.name, u.email, u.experience_level, u.target_role, u.avatar, u.created_at,
        (SELECT COUNT(*) FROM user_progress WHERE user_id = u.id) as total_activities,
        (SELECT COUNT(*) FROM saved_questions WHERE user_id = u.id) as saved_questions,
        (SELECT questions_completed FROM daily_goals WHERE user_id = u.id AND goal_date = CURDATE()) as todays_progress
       FROM users u WHERE u.id = ?`,
      [req.user.id]
    );
    res.json({ success: true, user: rows[0] });
  } catch (err) {
    next(err);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { name, experienceLevel, targetRole } = req.body;

    await pool.execute(
      'UPDATE users SET name = ?, experience_level = ?, target_role = ? WHERE id = ?',
      [name, experienceLevel, targetRole, req.user.id]
    );

    res.json({ success: true, message: 'Profile updated successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getProfile, updateProfile };
