import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(`Thiếu biến môi trường ${name}, xem file .env.example`);
  return value;
};

export const env = {
  baseURL: required('BASE_URL'),
  tokenCybersoft: required('TOKEN_CYBERSOFT'),
};
