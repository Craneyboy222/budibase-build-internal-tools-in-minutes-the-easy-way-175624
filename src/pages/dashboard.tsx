import React from 'react';
import Layout from '../components/Layout';
import { Button } from '../components/ui/Button';
import { useUser } from '../hooks/useUser';

const DashboardPage: React.FC = () => {
  const { user, loading, error } = useUser();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading user data</p>;

  return (
    <Layout title="Dashboard">
      <div className="container mx-auto mt-10">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-2">Welcome, {user?.name}</p>
        <div className="mt-4">
          <Button>View Applications</Button>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;