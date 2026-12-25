import rateLimit from 'express-rate-limit';

function getClientKey(req) {
  const netlifyIp = req.headers?.['x-nf-client-connection-ip'];
  if (typeof netlifyIp === 'string' && netlifyIp.trim()) return netlifyIp.trim();

  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }

  return req.ip || req.socket?.remoteAddress || 'anonymous';
}

const commonOptions = {
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: getClientKey,
  validate: {
    ip: false,
    xForwardedForHeader: false,
    trustProxy: false,
  },
};

export const inquiryLimiter = rateLimit({
  ...commonOptions,
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many messages sent recently. Please wait a few minutes and try again.',
    },
  },
});

export const assistantLimiter = rateLimit({
  ...commonOptions,
  windowMs: 5 * 60 * 1000,
  max: 40,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many assistant requests. Please pause briefly and try again.',
    },
  },
});
