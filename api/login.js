import { same, createToken } from './_auth.js';
import { checkLoginRateLimit } from './_rateLimit.js';

export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({
        error: 'Method not allowed'
      });
    }

    res.setHeader('Cache-Control', 'no-store');

    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      return res.status(500).json({
        error: 'Admin login is not configured'
      });
    }

    const { email, password } = req.body || {};

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password ||
      email.length > 254 ||
      password.length > 1024
    ) {
      return res.status(400).json({
        error: 'Invalid login details'
      });
    }

    // Shared MongoDB rate limiting
    const limit = await checkLoginRateLimit(req);

    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfter));

      return res.status(429).json({
        error: 'Too many login attempts. Try again later.'
      });
    }

    const validEmail = same(email.trim(), ADMIN_EMAIL);
    const validPassword = same(password, ADMIN_PASSWORD);

    if (!validEmail || !validPassword) {
      return res.status(401).json({
        error: 'Wrong email or password'
      });
    }

    return res.status(200).json({
      token: createToken()
    });

  } catch (error) {
    console.error('Login API error:', error);

    return res.status(500).json({
      error: 'Server error'
    });
  }
}