import { NextApiRequest, NextApiResponse } from 'next';
import { authenticateUser } from '../../services/authService';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', ['POST']);
      return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await authenticateUser(username, password);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Assume generateToken is a function that generates JWT tokens
    const token = generateToken(user);
    res.status(200).json({ token });
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export default handler;