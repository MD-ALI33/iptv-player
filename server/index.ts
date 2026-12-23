import bcrypt from 'bcryptjs';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import {
  CANONICAL_PRICES,
  db,
  getSetting,
  setSetting,
  type BrandSettings,
  type PaymentSettings,
} from './db.ts';

const PORT = Number(process.env.PORT || 3001);
const JWT_SECRET = process.env.JWT_SECRET || 'iptv-direct-usa-dev-secret-change-in-prod';

interface JwtPayload {
  userId: number;
  email: string;
  role: 'customer' | 'admin';
}

interface AuthedRequest extends Request {
  user?: JwtPayload;
}

function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  try {
    const decoded = jwt.verify(header.slice(7), JWT_SECRET) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

function adminMiddleware(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ error: 'Administrator access required.' });
    return;
  }
  next();
}

function maskSecret(val: string): string {
  if (!val) return '';
  if (val.length <= 6) return '••••••';
  return `${val.slice(0, 4)}••••${val.slice(-4)}`;
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/config/public', (_req, res) => {
  const brand = getSetting<BrandSettings>('brand', {
    name: 'IPTV DIRECT USA',
    tagline: 'Premium IPTV Streaming Experience',
    supportEmail: 'support@iptvdirectusa.com',
    whatsappNumber: '447916957620',
    whatsappDisplay: '+44 7916 957620',
  });
  const payment = getSetting<PaymentSettings>('payment', {
    enabled: false,
    provider: 'none',
    publicKey: '',
    secretKey: '',
    webhookSecret: '',
    instructions: 'Payment processing is not yet activated.',
  });

  res.json({
    brand,
    payment: {
      enabled: payment.enabled,
      provider: payment.provider,
      hasPublicKey: Boolean(payment.publicKey),
      instructions: payment.instructions,
    },
  });
});

// Auth routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || name.trim().length < 2) {
    res.status(400).json({ error: 'Name must be at least 2 characters.' });
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (!password || password.length < 8) {
    res.status(400).json({ error: 'Password must be at least 8 characters.' });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const hash = bcrypt.hashSync(password, 10);
  const result = db
    .prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'customer')")
    .run(name.trim(), normalizedEmail, hash);

  const userId = Number(result.lastInsertRowid);
  const user = { id: userId, name: name.trim(), email: normalizedEmail, role: 'customer' as const };
  const token = signToken({ userId, email: normalizedEmail, role: 'customer' });

  res.status(201).json({ token, user });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const row = db
    .prepare('SELECT id, name, email, password_hash, role FROM users WHERE email = ?')
    .get(email.trim().toLowerCase()) as
    | { id: number; name: string; email: string; password_hash: string; role: 'customer' | 'admin' }
    | undefined;

  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signToken({ userId: row.id, email: row.email, role: row.role });
  res.json({
    token,
    user: { id: row.id, name: row.name, email: row.email, role: row.role },
  });
});

app.get('/api/auth/me', authMiddleware, (req: AuthedRequest, res) => {
  const row = db
    .prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?')
    .get(req.user!.userId);
  if (!row) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }
  res.json({ user: row });
});

app.put('/api/auth/profile', authMiddleware, (req: AuthedRequest, res) => {
  const { name, currentPassword, newPassword } = req.body as {
    name?: string;
    currentPassword?: string;
    newPassword?: string;
  };

  if (name && name.trim().length >= 2) {
    db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name.trim(), req.user!.userId);
  }

  if (newPassword) {
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'New password must be at least 8 characters.' });
      return;
    }
    const row = db
      .prepare('SELECT password_hash FROM users WHERE id = ?')
      .get(req.user!.userId) as { password_hash: string } | undefined;
    if (!row || !currentPassword || !bcrypt.compareSync(currentPassword, row.password_hash)) {
      res.status(400).json({ error: 'Current password is incorrect.' });
      return;
    }
    const hash = bcrypt.hashSync(newPassword, 10);
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, req.user!.userId);
  }

  const updated = db
    .prepare('SELECT id, name, email, role FROM users WHERE id = ?')
    .get(req.user!.userId);
  res.json({ user: updated });
});

// Customer Order & Subscription routes
app.post('/api/orders', authMiddleware, (req: AuthedRequest, res) => {
  const { months, devices, deviceModel, notes } = req.body as {
    months?: number;
    devices?: number;
    deviceModel?: string;
    notes?: string;
  };

  const m = Number(months);
  const d = Number(devices);

  if (!CANONICAL_PRICES[m] || !CANONICAL_PRICES[m][d]) {
    res.status(400).json({ error: 'Invalid subscription duration or device count.' });
    return;
  }
  if (!deviceModel || deviceModel.trim().length < 2) {
    res.status(400).json({ error: 'Please specify your streaming device model.' });
    return;
  }

  const totalUsd = CANONICAL_PRICES[m][d];
  const user = db
    .prepare('SELECT id, name, email FROM users WHERE id = ?')
    .get(req.user!.userId) as { id: number; name: string; email: string } | undefined;

  if (!user) {
    res.status(404).json({ error: 'Account not found.' });
    return;
  }

  const payment = getSetting<PaymentSettings>('payment', {
    enabled: false,
    provider: 'none',
    publicKey: '',
    secretKey: '',
    webhookSecret: '',
    instructions: '',
  });

  const paymentActive = payment.enabled && payment.provider !== 'none';
  const initialStatus = paymentActive ? 'pending_payment' : 'awaiting_payment_config';
  const orderCode = `ORD-${Date.now().toString().slice(-6)}`;

  const orderResult = db
    .prepare(
      `INSERT INTO orders (order_code, user_id, customer_name, customer_email, months, devices, total_usd, device_model, status, payment_provider, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      orderCode,
      user.id,
      user.name,
      user.email,
      m,
      d,
      totalUsd,
      deviceModel.trim(),
      initialStatus,
      paymentActive ? payment.provider : 'none',
      (notes || '').trim()
    );

  const orderId = Number(orderResult.lastInsertRowid);
  const planLabel = `${m === 1 ? '1 Month' : `${m} Months`} · ${d} ${d === 1 ? 'Device' : 'Devices'}`;

  db.prepare(
    `INSERT INTO subscriptions (user_id, order_id, plan_label, months, devices, status)
     VALUES (?, ?, ?, ?, ?, 'pending_provisioning')`
  ).run(user.id, orderId, planLabel, m, d);

  const createdOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);

  res.status(201).json({
    order: createdOrder,
    paymentConfigured: paymentActive,
    provider: payment.provider,
    message: paymentActive
      ? 'Order created and awaiting payment confirmation.'
      : 'Order saved in your account. Payment processing is currently disabled until the store owner configures a payment provider.',
  });
});

app.get('/api/my/orders', authMiddleware, (req: AuthedRequest, res) => {
  const orders = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC')
    .all(req.user!.userId);
  res.json({ orders });
});

app.get('/api/my/subscriptions', authMiddleware, (req: AuthedRequest, res) => {
  const subscriptions = db
    .prepare(
      `SELECT s.*, o.order_code, o.status as order_status, o.total_usd
       FROM subscriptions s
       JOIN orders o ON o.id = s.order_id
       WHERE s.user_id = ?
       ORDER BY s.id DESC`
    )
    .all(req.user!.userId);
  res.json({ subscriptions });
});

// Admin routes
app.get('/api/admin/overview', authMiddleware, adminMiddleware, (_req, res) => {
  const paidRevenue = db
    .prepare("SELECT COALESCE(SUM(total_usd), 0) as total FROM orders WHERE status = 'paid'")
    .get() as { total: number };
  const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number };
  const pendingOrders = db
    .prepare(
      "SELECT COUNT(*) as count FROM orders WHERE status IN ('awaiting_payment_config', 'pending_payment')"
    )
    .get() as { count: number };
  const activeSubs = db
    .prepare("SELECT COUNT(*) as count FROM subscriptions WHERE status = 'active'")
    .get() as { count: number };
  const totalCustomers = db
    .prepare("SELECT COUNT(*) as count FROM users WHERE role = 'customer'")
    .get() as { count: number };

  res.json({
    paidRevenueUsd: paidRevenue.total,
    totalOrders: totalOrders.count,
    pendingOrders: pendingOrders.count,
    activeSubscriptions: activeSubs.count,
    totalCustomers: totalCustomers.count,
  });
});

app.get('/api/admin/orders', authMiddleware, adminMiddleware, (_req, res) => {
  const orders = db
    .prepare(
      `SELECT o.*, s.id as subscription_id, s.status as subscription_status, s.server_url, s.xtream_username, s.expires_at
       FROM orders o
       LEFT JOIN subscriptions s ON s.order_id = o.id
       ORDER BY o.id DESC`
    )
    .all();
  res.json({ orders });
});

app.patch('/api/admin/orders/:id', authMiddleware, adminMiddleware, (req, res) => {
  const orderId = Number(req.params.id);
  const { status, subscriptionStatus, serverUrl, xtreamUsername, expiresAt } = req.body as {
    status?: string;
    subscriptionStatus?: string;
    serverUrl?: string;
    xtreamUsername?: string;
    expiresAt?: string;
  };

  const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!existing) {
    res.status(404).json({ error: 'Order not found.' });
    return;
  }

  const allowedStatuses = [
    'awaiting_payment_config',
    'pending_payment',
    'paid',
    'cancelled',
    'refunded',
  ];
  if (status && allowedStatuses.includes(status)) {
    db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(
      status,
      orderId
    );
  }

  if (subscriptionStatus || serverUrl !== undefined || xtreamUsername !== undefined || expiresAt !== undefined) {
    const sub = db.prepare('SELECT * FROM subscriptions WHERE order_id = ?').get(orderId) as
      | { status: string; server_url: string; xtream_username: string; expires_at: string }
      | undefined;
    if (sub) {
      db.prepare(
        `UPDATE subscriptions
         SET status = ?, server_url = ?, xtream_username = ?, expires_at = ?
         WHERE order_id = ?`
      ).run(
        subscriptionStatus || sub.status,
        serverUrl !== undefined ? serverUrl : sub.server_url,
        xtreamUsername !== undefined ? xtreamUsername : sub.xtream_username,
        expiresAt !== undefined ? expiresAt : sub.expires_at,
        orderId
      );
    }
  }

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  res.json({ order: updated });
});

app.get('/api/admin/customers', authMiddleware, adminMiddleware, (_req, res) => {
  const customers = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.created_at,
              COUNT(DISTINCT o.id) as order_count,
              COALESCE(SUM(CASE WHEN o.status = 'paid' THEN o.total_usd ELSE 0 END), 0) as total_spent
       FROM users u
       LEFT JOIN orders o ON o.user_id = u.id
       WHERE u.role = 'customer'
       GROUP BY u.id
       ORDER BY u.id DESC`
    )
    .all();
  res.json({ customers });
});

app.get('/api/admin/settings', authMiddleware, adminMiddleware, (_req, res) => {
  const brand = getSetting<BrandSettings>('brand', {
    name: 'IPTV DIRECT USA',
    tagline: 'Premium IPTV Streaming Experience',
    supportEmail: 'support@iptvdirectusa.com',
    whatsappNumber: '447916957620',
    whatsappDisplay: '+44 7916 957620',
  });
  const payment = getSetting<PaymentSettings>('payment', {
    enabled: false,
    provider: 'none',
    publicKey: '',
    secretKey: '',
    webhookSecret: '',
    instructions: '',
  });

  res.json({
    brand,
    payment: {
      enabled: payment.enabled,
      provider: payment.provider,
      publicKey: payment.publicKey,
      secretKeyMasked: maskSecret(payment.secretKey),
      webhookSecretMasked: maskSecret(payment.webhookSecret),
      hasSecretKey: Boolean(payment.secretKey),
      instructions: payment.instructions,
    },
  });
});

app.put('/api/admin/settings/brand', authMiddleware, adminMiddleware, (req, res) => {
  const { name, tagline, supportEmail, whatsappNumber, whatsappDisplay } =
    req.body as Partial<BrandSettings>;
  const current = getSetting<BrandSettings>('brand', {
    name: 'IPTV DIRECT USA',
    tagline: 'Premium IPTV Streaming Experience',
    supportEmail: 'support@iptvdirectusa.com',
    whatsappNumber: '447916957620',
    whatsappDisplay: '+44 7916 957620',
  });

  const updated: BrandSettings = {
    name: (name || current.name).trim(),
    tagline: (tagline || current.tagline).trim(),
    supportEmail: (supportEmail || current.supportEmail).trim(),
    whatsappNumber: (whatsappNumber || current.whatsappNumber).trim(),
    whatsappDisplay: (whatsappDisplay || current.whatsappDisplay).trim(),
  };

  setSetting('brand', updated);
  res.json({ brand: updated });
});

app.put('/api/admin/settings/payment', authMiddleware, adminMiddleware, (req, res) => {
  const { enabled, provider, publicKey, secretKey, webhookSecret, instructions } = req.body as {
    enabled?: boolean;
    provider?: 'none' | 'stripe' | 'paypal' | 'manual';
    publicKey?: string;
    secretKey?: string;
    webhookSecret?: string;
    instructions?: string;
  };

  const current = getSetting<PaymentSettings>('payment', {
    enabled: false,
    provider: 'none',
    publicKey: '',
    secretKey: '',
    webhookSecret: '',
    instructions: '',
  });

  const nextProvider = provider ?? current.provider;
  const nextPublicKey = publicKey !== undefined ? publicKey.trim() : current.publicKey;
  const nextSecretKey =
    secretKey !== undefined && secretKey.trim() !== '' ? secretKey.trim() : current.secretKey;
  const nextWebhookSecret =
    webhookSecret !== undefined && webhookSecret.trim() !== ''
      ? webhookSecret.trim()
      : current.webhookSecret;

  if (enabled) {
    if (nextProvider === 'none') {
      res.status(400).json({ error: 'Select a payment provider before enabling live payments.' });
      return;
    }
    if ((nextProvider === 'stripe' || nextProvider === 'paypal') && (!nextPublicKey || !nextSecretKey)) {
      res.status(400).json({
        error: `Enter both Public/Client Key and Secret Key for ${nextProvider} before activating payments.`,
      });
      return;
    }
  }

  const updated: PaymentSettings = {
    enabled: Boolean(enabled),
    provider: nextProvider,
    publicKey: nextPublicKey,
    secretKey: nextSecretKey,
    webhookSecret: nextWebhookSecret,
    instructions: instructions !== undefined ? instructions.trim() : current.instructions,
  };

  setSetting('payment', updated);
  res.json({
    payment: {
      enabled: updated.enabled,
      provider: updated.provider,
      publicKey: updated.publicKey,
      secretKeyMasked: maskSecret(updated.secretKey),
      webhookSecretMasked: maskSecret(updated.webhookSecret),
      hasSecretKey: Boolean(updated.secretKey),
      instructions: updated.instructions,
    },
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`IPTV DIRECT USA API running on http://localhost:${PORT}`);
});
