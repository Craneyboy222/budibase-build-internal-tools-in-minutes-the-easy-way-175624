import React from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <Layout title="Product Detail">
      <div className="container mx-auto mt-10">
        <h1 className="text-3xl font-bold">Product Detail</h1>
        <p>Product ID: {id}</p>
      </div>
    </Layout>
  );
};

export default ProductDetailPage;