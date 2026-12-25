import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import apiRoutes from './routes/api.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.resolve(__dirname, '../../dist');

const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, '');

export function createApp({ serveStatic = env.serveFrontend } = {}) {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(
    helmet({
      // Allow Google Fonts and Material Symbols stylesheets when serving the built frontend.
      contentSecurityPolicy: false,
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        if (env.corsOrigins.includes(normalizeOrigin(origin))) return callback(null, true);
        return callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  app.use(express.json({ limit: '16kb' }));

  // Handle raw Buffer bodies provided by serverless-http in Netlify Functions.
  app.use((req, _res, next) => {
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString('utf8').trim();
      if (!text) {
        req.body = {};
        return next();
      }
      try {
        req.body = JSON.parse(text);
      } catch {
        const parseError = new Error('Invalid JSON');
        parseError.type = 'entity.parse.failed';
        return next(parseError);
      }
    }
    return next();
  });

  app.use('/api', apiRoutes);
  app.use('/api', notFoundHandler);

  if (serveStatic && fs.existsSync(path.join(CLIENT_DIST, 'index.html'))) {
    app.use(express.static(CLIENT_DIST));
    app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
      res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    });
  } else {
    app.use(notFoundHandler);
  }

  app.use(errorHandler);

  return app;
}
