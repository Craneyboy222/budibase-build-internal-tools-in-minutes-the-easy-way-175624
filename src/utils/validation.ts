import { body, param, validationResult } from 'express-validator';

export const validateUser = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};