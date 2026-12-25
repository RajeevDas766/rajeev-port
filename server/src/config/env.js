import dotenv from 'dotenv';

dotenv.config();

const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, '');

const parseOrigins = (raw) =>
  (raw || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173')
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean);

const port = Number.parseInt(process.env.PORT || '5000', 10);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number.isFinite(port) && port > 0 ? port : 5000,
  mongoUri: process.env.MONGODB_URI || '',
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  serveFrontend: process.env.SERVE_FRONTEND !== 'false',
};
