import bcrypt from 'bcryptjs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = path.resolve(import.meta.dirname, 'data.sqlite');
export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT NOT NULL UNIQUE,
    user_id INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    months INTEGER NOT NULL,
    devices INTEGER NOT NULL,
    total_usd REAL NOT NULL,
    device_model TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'awaiting_payment_config',
    payment_provider TEXT NOT NULL DEFAULT 'none',
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    order_id INTEGER NOT NULL,
    plan_label TEXT NOT NULL,
    months INTEGER NOT NULL,
    devices INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending_provisioning',
    server_url TEXT DEFAULT '',
    xtream_username TEXT DEFAULT '',
    expires_at TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (order_id) REFERENCES orders(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

export interface BrandSettings {
  name: string;
  tagline: string;
  supportEmail: string;
  whatsappNumber: string;
  whatsappDisplay: string;
}

export interface PaymentSettings {
  enabled: boolean;
  provider: 'none' | 'stripe' | 'paypal' | 'manual';
  publicKey: string;
  secretKey: string;
  webhookSecret: string;
  instructions: string;
}

const DEFAULT_BRAND: BrandSettings = {
  name: 'IPTV DIRECT USA',
  tagline: 'Premium IPTV Streaming Experience',
  supportEmail: 'support@iptvdirectusa.com',
  whatsappNumber: '447916957620',
  whatsappDisplay: '+44 7916 957620',
};

const DEFAULT_PAYMENT: PaymentSettings = {
  enabled: false,
  provider: 'none',
  publicKey: '',
  secretKey: '',
  webhookSecret: '',
  instructions:
    'Payment processing is not yet activated. Configure your payment provider and credentials in the Admin Dashboard.',
};

export function getSetting<T>(key: string, fallback: T): T {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as
    | { value: string }
    | undefined;
  if (!row) return fallback;
  try {
    return JSON.parse(row.value) as T;
  } catch {
    return fallback;
  }
}

export function setSetting<T>(key: string, value: T): void {
  db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  ).run(key, JSON.stringify(value));
}

// Seed defaults if missing
if (!db.prepare('SELECT 1 FROM settings WHERE key = ?').get('brand')) {
  setSetting('brand', DEFAULT_BRAND);
}
if (!db.prepare('SELECT 1 FROM settings WHERE key = ?').get('payment')) {
  setSetting('payment', DEFAULT_PAYMENT);
}

// Seed initial admin user if no admin exists
const existingAdmin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
if (!existingAdmin) {
  const hash = bcrypt.hashSync('Admin1234!', 10);
  db.prepare(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')"
  ).run('Store Admin', 'admin@iptvdirectusa.com', hash);
}

export const CANONICAL_PRICES: Record<number, Record<number, number>> = {
  1: { 1: 16, 2: 28, 3: 40, 4: 52, 5: 60 },
  3: { 1: 27, 2: 45, 3: 65, 4: 85, 5: 100 },
  6: { 1: 40, 2: 70, 3: 100, 4: 130, 5: 150 },
  12: { 1: 60, 2: 107, 3: 160, 4: 200, 5: 240 },
};
