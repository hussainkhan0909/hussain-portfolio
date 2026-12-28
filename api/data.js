import { verify } from './_auth.js';
import { db } from './_db.js';

const lists = [
  'projects',
  'skills',
  'featured',
  'experience',
  'education',
  'certifications'
];

export default async function handler(req, res) {
  try {
    // GET portfolio data
    if (req.method === 'GET') {
      const doc = await (await db())
        .collection('content')
        .findOne({ _id: 'main' });

      res.setHeader('Cache-Control', 'no-store');

      return res.status(200).json({
        data: doc?.data ?? null
      });
    }

    // Only GET and PUT allowed
    if (req.method !== 'PUT') {
      return res.status(405).json({
        error: 'Method not allowed'
      });
    }

    // Authentication
    if (!verify(req)) {
      return res.status(401).json({
        error: 'Please sign in again'
      });
    }

    // Request validation
    const data = req.body?.data;

    if (
      !data ||
      typeof data !== 'object' ||
      Array.isArray(data) ||
      !data.profile ||
      typeof data.profile !== 'object' ||
      Array.isArray(data.profile) ||
      !lists.every(key => Array.isArray(data[key]))
    ) {
      return res.status(400).json({
        error: 'Invalid data'
      });
    }

    // Save portfolio data
    await (await db())
      .collection('content')
      .updateOne(
        { _id: 'main' },
        { $set: { data } },
        { upsert: true }
      );

    return res.status(200).json({
      ok: true
    });

  } catch (error) {
    console.error('Data API error:', error);

    return res.status(500).json({
      error: 'Server error'
    });
  }
}
