import { checkSchema } from 'express-validator';

export const userValidationSchema = checkSchema({
  email: {
    isEmail: true,
    errorMessage: 'Invalid email',
  },
  password: {
    isLength: {
      options: { min: 8 },
      errorMessage: 'Password must be at least 8 characters long',
    },
  },
});

export const applicationValidationSchema = checkSchema({
  name: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Application name is required',
  },
});