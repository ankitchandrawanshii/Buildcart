import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'db.json');

class Store {
  constructor() {
    this.data = this.load();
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
      driverTrip: {}
    };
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
