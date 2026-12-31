import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Scheme } from '../models/Scheme.js';
import { schemes } from '../data/schemes.js';

// Safe to run again: inserts or updates by scheme id.
try {
  await connectDB();
  await Scheme.bulkWrite(
    schemes.map((s) => ({ updateOne: { filter: { id: s.id }, update: { $set: s }, upsert: true } }))
  );
  console.log(`Seeded ${schemes.length} schemes`);
} catch (err) {
  console.error('Seed failed:', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
