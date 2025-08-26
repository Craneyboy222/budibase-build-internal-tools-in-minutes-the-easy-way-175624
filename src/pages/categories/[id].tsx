import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { CategoryDetail } from '../../components/CategoryDetail';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return (
    <div className="container mx-auto p-4">
      <CategoryDetail category={category} />
    </div>
  );
};

export default CategoryDetailPage;
