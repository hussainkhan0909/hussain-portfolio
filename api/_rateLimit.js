import crypto from 'node:crypto';
import { db } from './_db.js';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

let indexPromise;

export async function checkLoginRateLimit(req) {
  const forwarded = req.headers['x-forwarded-for'];

  const ip = (
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown'
  );

  // Hash IP instead of storing the raw address
  const key = crypto
    .createHash('sha256')
    .update(ip)
    .digest('hex');

  const collection = (await db()).collection('login_rate_limits');

  // Automatically clean expired rate-limit records
  indexPromise ??= collection.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
  );

  await indexPromise;

  const now = new Date();
  const newExpiry = new Date(now.getTime() + WINDOW_MS);

  const result = await collection.findOneAndUpdate(
    { _id: key },
    [
      {
        $set: {
          count: {
            $cond: [
              { $gt: ['$expiresAt', now] },
              { $add: [{ $ifNull: ['$count', 0] }, 1] },
              1
            ]
          },
          expiresAt: {
            $cond: [
              { $gt: ['$expiresAt', now] },
              '$expiresAt',
              newExpiry
            ]
          }
        }
      }
    ],
    {
      upsert: true,
      returnDocument: 'after'
    }
  );

  const record = result?.value ?? result;

  const allowed = record.count <= MAX_ATTEMPTS;

  return {
    allowed,
    retryAfter: Math.max(
      1,
      Math.ceil((new Date(record.expiresAt).getTime() - Date.now()) / 1000)
    )
  };
}