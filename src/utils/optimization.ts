import { Client } from 'pg';

export const optimizeDatabase = async (client: Client) => {
  await client.query('CREATE INDEX IF NOT EXISTS idx_users_roles ON Users (role_id)');
  await client.query('CREATE INDEX IF NOT EXISTS idx_applications_components ON Applications (component_id)');
  await client.query('ANALYZE');
};

export const setupConnectionPooling = (poolSize: number) => {
  return {
    max: poolSize,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
  };
};

export const configureCDN = (app: any) => {
  app.use('/static', express.static('public', {
    maxAge: '1y',
    etag: false
  }));
};