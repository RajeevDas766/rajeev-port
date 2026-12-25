import serverless from 'serverless-http';
import { createApp } from '../../server/src/app.js';
import { connectDatabase, isDatabaseConnected } from '../../server/src/config/db.js';
import { env } from '../../server/src/config/env.js';

const app = createApp({ serveStatic: false });

const serverlessHandler = serverless(app, {
  request(req) {
    // Normalize Netlify Function URL paths while preserving query strings.
    const currentUrl = req.url || '/';
    const qIndex = currentUrl.indexOf('?');
    const pathname = qIndex >= 0 ? currentUrl.slice(0, qIndex) : currentUrl;
    const search = qIndex >= 0 ? currentUrl.slice(qIndex) : '';

    let normalizedPath = pathname;
    if (normalizedPath.startsWith('/.netlify/functions/api')) {
      normalizedPath = normalizedPath.slice('/.netlify/functions/api'.length) || '/';
    }

    if (!normalizedPath.startsWith('/api')) {
      normalizedPath = `/api${normalizedPath.startsWith('/') ? normalizedPath : `/${normalizedPath}`}`;
    }

    req.url = `${normalizedPath}${search}`;
  },
});

let connectionPromise = null;

async function ensureDatabase() {
  if (isDatabaseConnected() || !env.mongoUri) return;
  if (!connectionPromise) {
    connectionPromise = connectDatabase(env.mongoUri).finally(() => {
      connectionPromise = null;
    });
  }
  await connectionPromise;
}

export async function handler(event, context) {
  context.callbackWaitsForEmptyEventLoop = false;
  await ensureDatabase();
  return serverlessHandler(event, context);
}
