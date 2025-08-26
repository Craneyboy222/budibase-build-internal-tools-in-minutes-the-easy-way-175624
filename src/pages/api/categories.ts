import { NextApiRequest, NextApiResponse } from 'next';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/categoryService';
import { authenticateRequest } from '../../middleware/authMiddleware';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    await authenticateRequest(req);

    switch (req.method) {
      case 'GET':
        const categories = await getCategories();
        res.status(200).json(categories);
        break;
      case 'POST':
        const newCategory = await createCategory(req.body);
        res.status(201).json(newCategory);
        break;
      case 'PUT':
        const updatedCategory = await updateCategory(req.body);
        res.status(200).json(updatedCategory);
        break;
      case 'DELETE':
        await deleteCategory(req.body.id);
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