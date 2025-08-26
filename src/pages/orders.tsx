import React from 'react';
import Layout from '../components/Layout';
import { OrderList } from '../components/OrderList';

const OrdersPage: React.FC = () => {
  return (
    <Layout title="Orders">
      <div className="container mx-auto mt-10">
        <h1 className="text-3xl font-bold">Orders</h1>
        <OrderList />
      </div>
    </Layout>
  );
};

export default OrdersPage;