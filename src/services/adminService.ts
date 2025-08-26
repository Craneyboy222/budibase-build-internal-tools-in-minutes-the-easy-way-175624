import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';

export class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find({ relations: ['roles'] });
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async assignRole(req: Request, res: Response, next: NextFunction) {
    const { userId, roleId } = req.body;
    try {
      const userRepository = getRepository(User);
      const user = await userRepository.findOne(userId);
      const roleRepository = getRepository(Role);
      const role = await roleRepository.findOne(roleId);

      if (!user || !role) {
        return res.status(404).json({ message: 'User or Role not found' });
      }

      user.roles.push(role);
      await userRepository.save(user);
      res.json(user);
    } catch (error) {
      console.error('Error assigning role:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
