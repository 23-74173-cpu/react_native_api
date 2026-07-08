import cors from 'cors';
import crypto from 'crypto'; // Gagamitin natin ito para sa MD5 kapalit ng bcrypt
import express, { Request, Response } from 'express';
import mysql from 'mysql2/promise';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
// IP ng machine na nagra-run ng Express server (parehas sa api/axiosConfig.ts)
const myIP = '10.136.186.56';

// local database configuration
// Maaaring i-override gamit ang environment variables kung kailangan.
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || '3308'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'sample_db',
  waitForConnections: true,
  connectionLimit: 10,
});

// Helper function
const md5Hash = (text: string): string => {
  return crypto.createHash('md5').update(text).digest('hex');
};

app.get('/api/test', (req: Request, res: Response) => {
  res.json({
    status: "Buhay ang Node.js backend ko!",
    oras: new Date().toLocaleTimeString()
  });
});

// LOGIN API ENDPOINT
app.post('/api/login', async (req: Request, res: Response): Promise<any> => {
  const { email, password } = req.body;
  try {
    const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(400).json({ error: 'Wrong email or password.' });
    }

    const user = rows[0];

    // I-hash ang input password gamit ang MD5 at ikumpara sa nasa database
    const hashedInputPassword = md5Hash(password);

    if (hashedInputPassword !== user.password) {
      return res.status(400).json({ error: 'Wrong email or password.' });
    }

    return res.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    return res.status(500).json({ error: (error as Error).message });
  }
});

// REGISTER API ENDPOINT
app.post('/api/register', async (req: Request, res: Response): Promise<any> => {
  const { name, email, password } = req.body;
  try {
    // Gagamit na ng MD5 hashing dito
    const hashedPassword = md5Hash(password);

    await pool.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword]);
    return res.status(201).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: (error as Error).message });
  }
});

// get all the users from the database
app.get('/api/users', async (req: Request, res: Response): Promise<any> => {
  try {
    // Kukunin lang ang id, name, at email ng mga users
    const [rows]: any = await pool.query('SELECT * FROM users');
    return res.json({ success: true, users: rows });
  } catch (error) {
    return res.status(500).json({ error: (error as Error).message });
  }
});

// Startup DB health check bago mag-listen
async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('Database connection: OK');
  } catch (error) {
    console.error('Database connection failed:', (error as Error).message);
    console.error('Please check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, and DB_NAME in server.ts or environment variables.');
    process.exit(1);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`API Server running at http://${myIP}:${PORT}`);
  });
}

startServer();
