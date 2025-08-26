import React from 'react';
import Layout from '../components/Layout';
import { useUser } from '../hooks/useUser';

const ProfilePage: React.FC = () => {
  const { user, loading, error } = useUser();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading profile</p>;

  return (
    <Layout title="Profile">
      <div className="container mx-auto mt-10">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-2">Name: {user?.name}</p>
        <p>Email: {user?.email}</p>
      </div>
    </Layout>
  );
};

export default ProfilePage;