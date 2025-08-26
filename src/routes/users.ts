import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { createUser, getUsers, getUserById, updateUser, deleteUser } from '../controllers/userController';
import { UserRole } from '../models/Role';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateUserCreation = [
  check('email').isEmail().withMessage('Email is not valid'),
  check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  check('role').isIn(Object.values(UserRole)).withMessage('Invalid role'),
];

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', authenticateUser, authorizeRole(UserRole.Admin), async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.status(200).json(users);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// @route   POST /api/users
// @desc    Create a new user
// @access  Private (Admin only)
router.post('/', authenticateUser, authorizeRole(UserRole.Admin), validateUserCreation, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password, role } = req.body;
    const newUser = await createUser(email, password, role);
    res.status(201).json(newUser);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin and User themselves)
router.get('/:id', authenticateUser, async (req: Request, res: Response) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// @route   PUT /api/users/:id
// @desc    Update user details
// @access  Private (Admin and User themselves)
router.put('/:id', authenticateUser, async (req: Request, res: Response) => {
  try {
    const updatedUser = await updateUser(req.params.id, req.body);
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(updatedUser);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete a user
// @access  Private (Admin only)
router.delete('/:id', authenticateUser, authorizeRole(UserRole.Admin), async (req: Request, res: Response) => {
  try {
    const deletedUser = await deleteUser(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

export default router;
