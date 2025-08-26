import { NextApiRequest, NextApiResponse } from 'next';
import { getUsers, createUser, updateUser, deleteUser } from '../../services/userService';
import { authenticateRequest } from '../../middleware/authMiddleware';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    await authenticateRequest(req);

    switch (req.method) {
      case 'GET':
        const users = await getUsers();
        res.status(200).json(users);
        break;
      case 'POST':
        const newUser = await createUser(req.body);
        res.status(201).json(newUser);
        break;
      case 'PUT':
        const updatedUser = await updateUser(req.body);
        res.status(200).json(updatedUser);
        break;
      case 'DELETE':
        await deleteUser(req.body.id);
        res.status(204).end();
        break;
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).json({ message: 'Method Not Allowed' });
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export default handler;