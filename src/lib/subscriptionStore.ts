import fs from 'fs';
import path from 'path';

export interface StoredSubscription {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  notificationTime: string;
  dailyRemindersEnabled: boolean;
  selectedExams: string[];
  preferredLanguage: string;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'subscriptions.json');

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, '[]', 'utf-8');
  }
}

export function getSubscriptions(): StoredSubscription[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(FILE_PATH, 'utf-8');
    return JSON.parse(raw) as StoredSubscription[];
  } catch {
    return [];
  }
}

export function saveSubscription(sub: StoredSubscription): void {
  const existing = getSubscriptions();
  const filtered = existing.filter((item) => item.endpoint !== sub.endpoint);
  filtered.push(sub);
  fs.writeFileSync(FILE_PATH, JSON.stringify(filtered, null, 2), 'utf-8');
}

export function removeSubscription(endpoint: string): void {
  const existing = getSubscriptions();
  const filtered = existing.filter((item) => item.endpoint !== endpoint);
  fs.writeFileSync(FILE_PATH, JSON.stringify(filtered, null, 2), 'utf-8');
}