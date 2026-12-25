import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { Portfolio } from '../models/Portfolio.js';
import { SEED_PORTFOLIO } from '../data/seedPortfolio.js';

async function runSeed() {
  const connected = await connectDatabase(env.mongoUri);
  if (!connected) {
    console.error('[seed] Aborted: set a valid MONGODB_URI in server/.env before seeding.');
    process.exitCode = 1;
    return;
  }

  try {
    await Portfolio.findOneAndUpdate(
      { slug: SEED_PORTFOLIO.slug },
      { $set: SEED_PORTFOLIO },
      { upsert: true, new: true, runValidators: true }
    );
    console.log(`[seed] Upserted portfolio "${SEED_PORTFOLIO.slug}".`);
  } finally {
    await disconnectDatabase();
  }
}

runSeed().catch((error) => {
  console.error('[seed] Unexpected failure:', error.message);
  process.exit(1);
});
