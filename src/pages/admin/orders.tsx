import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { OrderList } from '../../components/admin/OrderList';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';
import { AdminLayout } from '../../components/AdminLayout';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return (
    <AdminLayout>
      <div className="container mx-auto p-4">
        <OrderList orders={orders} />
      </div>
    </AdminLayout>
  );
};

export default AdminOrdersPage;
