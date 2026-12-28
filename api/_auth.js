import crypto from 'node:crypto';

// Secret validation
const secret = () => {
  const s = process.env.JWT_SECRET;

  if (!s || s.length < 32) {
    throw new Error('JWT_SECRET missing or too short');
  }

  return s;
};

// Generate HMAC signature
const sign = payload =>
  crypto
    .createHmac('sha256', secret())
    .update(payload)
    .digest('base64url');

// Hash values for timing-safe comparison
const hash = value =>
  crypto
    .createHash('sha256')
    .update(String(value))
    .digest();

// Timing-safe comparison
export const same = (a, b) => {
  return crypto.timingSafeEqual(hash(a), hash(b));
};

// Create authentication token
export const createToken = () => {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Date.now() + 8 * 60 * 60 * 1000
    })
  ).toString('base64url');

  return `${payload}.${sign(payload)}`;
};

// Verify authentication token
export const verify = req => {
  try {
    const authorization = req.headers?.authorization || '';

    if (!authorization.startsWith('Bearer ')) {
      return false;
    }

    const token = authorization.slice(7);

    if (!token || token.length > 2048) {
      return false;
    }

    const parts = token.split('.');

    if (parts.length !== 2) {
      return false;
    }

    const [payload, signature] = parts;

    if (!payload || !signature) {
      return false;
    }

    // Verify signature
    if (!same(signature, sign(payload))) {
      return false;
    }

    // Decode payload
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    );

    // Validate expiration
    if (
      !decoded ||
      !Number.isFinite(decoded.exp) ||
      decoded.exp <= Date.now()
    ) {
      return false;
    }

    return true;

  } catch {
    return false;
  }
};