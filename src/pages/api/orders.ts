import { NextApiRequest, NextApiResponse } from 'next';
import { getOrders, createOrder, updateOrder, deleteOrder } from '../../services/orderService';
import { authenticateRequest } from '../../middleware/authMiddleware';
import { logError, logRequest } from '../../utils/logger';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  logRequest(req);
  try {
    await authenticateRequest(req);

    switch (req.method) {
      case 'GET':
        const orders = await getOrders();
        res.status(200).json(orders);
        break;
      case 'POST':
        const newOrder = await createOrder(req.body);
        res.status(201).json(newOrder);
        break;
      case 'PUT':
        const updatedOrder = await updateOrder(req.body);
        res.status(200).json(updatedOrder);
        break;
      case 'DELETE':
        await deleteOrder(req.body.id);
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