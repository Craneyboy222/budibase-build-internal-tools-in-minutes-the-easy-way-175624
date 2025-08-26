import React from 'react';
import Layout from '../components/Layout';
import { ProductList } from '../components/ProductList';

const ProductsPage: React.FC = () => {
  return (
    <Layout title="Products">
      <div className="container mx-auto mt-10">
        <h1 className="text-3xl font-bold">Products</h1>
        <ProductList />
      </div>
    </Layout>
  );
};

export default ProductsPage;