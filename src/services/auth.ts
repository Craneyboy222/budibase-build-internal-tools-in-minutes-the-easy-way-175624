import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../types/auth';
import { JWT_SECRET, JWT_EXPIRATION } from '../config/security';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const validatePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user: User): string => {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

export const getUserById = async (id: string): Promise<User | null> => {
  // Fetch user from database
  return null;
};