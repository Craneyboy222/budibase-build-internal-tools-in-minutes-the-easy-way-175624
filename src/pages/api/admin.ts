import { NextApiRequest, NextApiResponse } from 'next';
import { getAdminData, updateAdminSettings } from '../../services/adminService';
import { authenticateRequest, authorizeAdmin } from '../../middleware/authMiddleware';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    await authenticateRequest(req);
    await authorizeAdmin(req);

    switch (req.method) {
      case 'GET':
        const adminData = await getAdminData();
        res.status(200).json(adminData);
        break;
      case 'PUT':
        const updatedSettings = await updateAdminSettings(req.body);
        res.status(200).json(updatedSettings);
        break;
      default:
        res.setHeader('Allow', ['GET', 'PUT']);
        res.status(405).json({ message: 'Method Not Allowed' });
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export default handler;