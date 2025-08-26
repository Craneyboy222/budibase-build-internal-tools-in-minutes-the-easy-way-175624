import { NextApiRequest, NextApiResponse } from 'next';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/productService';
import { authenticateRequest } from '../../middleware/authMiddleware';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    await authenticateRequest(req);

    switch (req.method) {
      case 'GET':
        const products = await getProducts();
        res.status(200).json(products);
        break;
      case 'POST':
        const newProduct = await createProduct(req.body);
        res.status(201).json(newProduct);
        break;
      case 'PUT':
        const updatedProduct = await updateProduct(req.body);
        res.status(200).json(updatedProduct);
        break;
      case 'DELETE':
        await deleteProduct(req.body.id);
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