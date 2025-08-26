import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserList } from '../../components/admin/UserList';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';
import { AdminLayout } from '../../components/AdminLayout';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/users')
      .then(response => {
        setUsers(response.data);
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
        <UserList users={users} />
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
