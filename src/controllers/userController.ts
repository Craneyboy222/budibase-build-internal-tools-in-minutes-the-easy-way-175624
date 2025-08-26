import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { UserService } from '../services/userService';
import { User } from '../models/user';

const router = express.Router();

// Get all users
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/',
  body('email').isEmail(),
  body('password').isLength({ min: 5 }),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user: User = req.body;
      const newUser = await UserService.createUser(user);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
