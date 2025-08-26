import React from 'react';
import Link from 'next/link';
import { Button } from '../components/ui/Button';
import Layout from '../components/Layout';

const HomePage: React.FC = () => {
  return (
    <Layout title="Home">
      <main className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold">Welcome to the Enterprise App</h1>
        <p className="mt-3 text-lg">
          Get started by editing <code className="p-2 font-mono text-lg bg-gray-100 rounded-md">pages/index.tsx</code>
        </p>
        <div className="mt-6">
          <Link href="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </main>
    </Layout>
  );
};

export default HomePage;