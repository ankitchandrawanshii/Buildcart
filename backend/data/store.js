import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { hashPassword } from '../utils/cryptoAuth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'db.json');

function createDefaultUsers() {
  const defaultHash = hashPassword('123456');
  return [
    {
      id: 'usr-customer-1',
      name: 'Shree Krishna Constructions',
      emailOrPhone: 'contractor@buildkart.in',
      passwordHash: defaultHash,
      role: 'customer',
      phone: '+91 98450 12398',
      gstin: '29AABCU9603R1ZM',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-supplier-1',
      name: 'Deccan Infra Supplies Ltd.',
      emailOrPhone: 'supplier@buildkart.in',
      passwordHash: defaultHash,
      role: 'supplier',
      phone: '+91 99001 44556',
      gstin: '29AAACD4412K1ZP',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-driver-1',
      name: 'Ramesh Kumar',
      emailOrPhone: 'driver@buildkart.in',
      passwordHash: defaultHash,
      role: 'driver',
      phone: '+91 94481 77312',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-admin-1',
      name: 'BuildKart Admin',
      emailOrPhone: 'admin@buildkart.in',
      passwordHash: defaultHash,
      role: 'admin',
      phone: '1800-420-BUILD',
      createdAt: new Date().toISOString()
    }
  ];
}

class Store {
  constructor() {
    this.data = this.load();
    this.ensureDefaultUsers();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed reading db.json, initializing empty store:', e);
    }
    return {
      categories: [],
      products: [],
      suppliers: [],
      orders: [],
      reviews: [],
      pendingSuppliers: [],
      driverTrip: {},
      users: []
    };
  }

  ensureDefaultUsers() {
    if (!Array.isArray(this.data.users) || this.data.users.length === 0) {
      this.data.users = createDefaultUsers();
      this.save();
    }
  }

  save(newData) {
    if (newData) {
      this.data = newData;
    }
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed writing db.json:', e);
    }
  }

  get(key) {
    return this.data[key] || [];
  }

  set(key, value) {
    this.data[key] = value;
    this.save();
  }

  all() {
    return this.data;
  }
}

export const db = new Store();
