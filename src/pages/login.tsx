import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    // Handle login logic
    router.push('/dashboard');
  };

  return (
    <Layout title="Login">
      <form onSubmit={handleSubmit} className="flex flex-col max-w-md mx-auto mt-10">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>
        <Input
          type="email"
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" className="mt-4">Login</Button>
      </form>
    </Layout>
  );
};

export default LoginPage;