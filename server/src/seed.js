import 'dotenv/config';
import mongoose from 'mongoose';
import { connectStorage, getStorageMode } from './store.js';

async function run() {
  await connectStorage();
  console.log(`[SLA Seed] Completed seed check using storage mode: ${getStorageMode()}`);
  if (mongoose.connection.readyState === 1) {
    await mongoose.disconnect();
  }
}

run().catch((err) => {
  console.error('[SLA Seed] Failed:', err);
  process.exit(1);
});
