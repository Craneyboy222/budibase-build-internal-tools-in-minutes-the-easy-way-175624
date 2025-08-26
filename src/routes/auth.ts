import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { OAuth2Client } from 'google-auth-library';
import { logError } from '../utils/logger';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

// Initialize OAuth2 client
const oAuth2Client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// User registration
router.post('/register',
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(409).json({ message: 'User already exists' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ email, password: hashedPassword });
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.status(201).json({ token });
    } catch (error) {
      logError('Registration Error', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// User login
router.post('/login',
  body('email').isEmail().normalizeEmail(),
  body('password').exists(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.json({ token });
    } catch (error) {
      logError('Login Error', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// OAuth2 Login
router.post('/oauth2/google', async (req: Request, res: Response) => {
  const { token } = req.body;
  try {
    const ticket = await oAuth2Client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    if (!payload) {
      return res.status(401).json({ message: 'Invalid Google token' });
    }
    const { email } = payload;
    let user = await User.findOne({ where: { email } });
    if (!user) {
      user = await User.create({ email, password: '' });
    }
    const jwtToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    res.json({ token: jwtToken });
  } catch (error) {
    logError('OAuth2 Login Error', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Token verification
router.get('/verify', authenticateToken, (req: Request, res: Response) => {
  res.status(200).json({ message: 'Token is valid' });
});

export default router;
