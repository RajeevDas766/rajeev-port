import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEV_STORE_PATH = path.resolve(__dirname, '../../data/inquiries.dev.json');

export async function saveLocalInquiry(data) {
  await fs.mkdir(path.dirname(DEV_STORE_PATH), { recursive: true });

  let existing = [];
  try {
    const raw = await fs.readFile(DEV_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      throw error;
    }
  }

  const record = {
    id: randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  };

  existing.unshift(record);
  await fs.writeFile(DEV_STORE_PATH, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');

  return record;
}
