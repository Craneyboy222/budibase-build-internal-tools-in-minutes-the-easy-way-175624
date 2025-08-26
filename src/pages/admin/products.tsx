import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductList } from '../../components/admin/ProductList';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';
import { AdminLayout } from '../../components/AdminLayout';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/products')
      .then(response => {
        setProducts(response.data);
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
        <ProductList products={products} />
      </div>
    </AdminLayout>
  );
};

export default AdminProductsPage;
