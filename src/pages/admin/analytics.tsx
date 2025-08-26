import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AnalyticsDashboard } from '../../components/admin/AnalyticsDashboard';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';
import { AdminLayout } from '../../components/AdminLayout';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => {
        setAnalyticsData(response.data);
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
        <AnalyticsDashboard data={analyticsData} />
      </div>
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;
