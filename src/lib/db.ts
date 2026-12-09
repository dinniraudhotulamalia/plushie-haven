import { Pool } from "pg";

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string | null;
  image: string | null;
  created_at: string;
};

const SEED_PRODUCTS: { name: string; price: number; description: string }[] = [
  {
    name: "Bear Plush",
    price: 45000,
    description: "Boneka beruang lembut, tinggi 25 cm, bahan velboa halus dan hypoallergenic.",
  },
  {
    name: "Bunny Plush",
    price: 48000,
    description: "Kelinci bertelinga panjang, tinggi 30 cm, isian dacron empuk untuk dipeluk.",
  },
  {
    name: "Frog Plush",
    price: 42000,
    description: "Katak hijau mungil berwajah ceria, tinggi 22 cm, cocok jadi teman meja kerja.",
  },
  {
    name: "Cat Plush",
    price: 46000,
    description: "Kucing manis dengan ekor melengkung, tinggi 28 cm, bahan plush super lembut.",
  },
  {
    name: "Penguin Plush",
    price: 50000,
    description: "Penguin gemuk berperut putih, tinggi 26 cm, nyaman untuk bantal peluk.",
  },
  {
    name: "Chick Plush",
    price: 40000,
    description: "Anak ayam kuning kecil, tinggi 20 cm, ringan dan pas untuk hadiah.",
  },
];

/**
 * Connection string is read ONLY from environment variables.
 * Never hardcode credentials in the source.
 */
function getConnectionString(): string {
  const raw = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!raw) {
    throw new Error(
      "DATABASE_URL (atau POSTGRES_URL) belum diatur. Salin .env.example ke .env.local lalu isi nilainya."
    );
  }
  return raw;
}

const globalForDb = globalThis as unknown as {
  __pgPool?: Pool;
  __dbReady?: Promise<void>;
};

function getPool(): Pool {
  if (globalForDb.__pgPool) return globalForDb.__pgPool;

  const url = new URL(getConnectionString());
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);

  // pg lets the URL's sslmode override the `ssl` option, so remove it and set SSL explicitly.
  url.searchParams.delete("sslmode");
  url.searchParams.delete("supa");

  globalForDb.__pgPool = new Pool({
    connectionString: url.toString(),
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 3, // small pool: serverless functions on Vercel Hobby
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });
  return globalForDb.__pgPool;
}

/** Lightweight query helper. */
export async function query<T = unknown>(text: string, params: unknown[] = []) {
  const result = await getPool().query(text, params);
  return result.rows as T[];
}

/**
 * Auto-init: create the `products` table if missing and seed 6 starter rows
 * when the table is empty. Runs once per server instance.
 */
export function ensureDb(): Promise<void> {
  if (!globalForDb.__dbReady) {
    globalForDb.__dbReady = (async () => {
      // Semua langkah init berjalan dalam satu transaksi dengan advisory lock,
      // supaya beberapa request/instance serentak tidak mengisi data awal dua kali.
      const client = await getPool().connect();
      try {
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(918273645)");

        await client.query(`
          CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            price INTEGER NOT NULL,
            description TEXT,
            created_at TIMESTAMP DEFAULT NOW()
          )
        `);

        // Kolom foto (disimpan sebagai data URL kecil). Aman dijalankan berulang kali.
        await client.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS image TEXT");

        const { rows } = await client.query("SELECT COUNT(*)::int AS count FROM products");
        if (rows[0].count === 0) {
          for (const p of SEED_PRODUCTS) {
            await client.query(
              "INSERT INTO products (name, price, description) VALUES ($1, $2, $3)",
              [p.name, p.price, p.description]
            );
          }
        }
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK").catch(() => {});
        throw err;
      } finally {
        client.release();
      }
    })().catch((err) => {
      // Allow a retry on the next request if init failed.
      globalForDb.__dbReady = undefined;
      throw err;
    });
  }
  return globalForDb.__dbReady;
}

export async function getProducts(): Promise<Product[]> {
  await ensureDb();
  const rows = await query<Product & { created_at: Date }>(
    "SELECT id, name, price, description, image, created_at FROM products ORDER BY id DESC"
  );
  return rows.map((r) => ({ ...r, created_at: new Date(r.created_at).toISOString() }));
}

export async function createProduct(input: {
  name: string;
  price: number;
  description: string | null;
  image: string | null;
}): Promise<Product> {
  await ensureDb();
  const rows = await query<Product & { created_at: Date }>(
    `INSERT INTO products (name, price, description, image)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, price, description, image, created_at`,
    [input.name, input.price, input.description, input.image]
  );
  const r = rows[0];
  return { ...r, created_at: new Date(r.created_at).toISOString() };
}
