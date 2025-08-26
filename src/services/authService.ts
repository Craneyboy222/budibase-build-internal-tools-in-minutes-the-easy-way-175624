import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { promisify } from 'util';
import { User, Role } from '../models'; // Assuming ORM like Sequelize
import { JWT_SECRET, JWT_EXPIRATION } from '../config';
import { logger } from '../utils/logger';

interface AuthRequest extends Request {
  user?: any;
}

const signToken = (id: string, role: string): string => {
  return jwt.sign({ id, role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRATION
  });
};

export const authenticateUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { authorization } = req.headers;
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authorization.split(' ')[1];
    const decoded: any = await promisify(jwt.verify)(token, JWT_SECRET);

    const user = await User.findByPk(decoded.id, {
      include: [{ model: Role, attributes: ['name'] }]
    });

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const loginUser = async (req: AuthRequest, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });

    if (!user || !(await user.validatePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user.id, user.Role.name);

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: {
          id: user.id,
          username: user.username,
          role: user.Role.name
        }
      }
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const protectRoute = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.Role.name)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};
