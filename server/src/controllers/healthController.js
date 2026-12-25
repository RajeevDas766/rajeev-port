import { getDatabaseStatus, isDatabaseConnected } from '../config/db.js';

export function getHealth(_req, res) {
  const connected = isDatabaseConnected();
  res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      database: getDatabaseStatus(),
      databaseConnected: connected,
      uptimeSeconds: Math.floor(process.uptime()),
    },
  });
}
