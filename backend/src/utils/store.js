import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEED_DISCUSSIONS } from '../data/seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');
const DISCUSSIONS_FILE = path.join(DATA_DIR, 'discussions.json');
const REPORTS_FILE = path.join(DATA_DIR, 'reports.json');

async function ensureFile(filePath, defaultContent) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify(defaultContent, null, 2), 'utf8');
  }
}

export async function readDiscussions() {
  await ensureFile(DISCUSSIONS_FILE, SEED_DISCUSSIONS);
  const raw = await fs.readFile(DISCUSSIONS_FILE, 'utf8');
  return JSON.parse(raw);
}

export async function writeDiscussions(discussions) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DISCUSSIONS_FILE, JSON.stringify(discussions, null, 2), 'utf8');
}

export async function appendReport(report) {
  await ensureFile(REPORTS_FILE, []);
  const raw = await fs.readFile(REPORTS_FILE, 'utf8');
  const reports = JSON.parse(raw);
  reports.push(report);
  await fs.writeFile(REPORTS_FILE, JSON.stringify(reports, null, 2), 'utf8');
}
