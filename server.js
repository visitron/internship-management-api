// server.js
import express from 'express';
import postgres from 'postgres';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

// Neon Postgres connection
const sql = postgres(process.env.DATABASE_URL); // Replace with your Neon Postgres connection string

// Example: get companies
app.get('/companies', async (req, res) => {
  try {
    const companies = await sql`SELECT company_name, rating FROM companies LIMIT 10`;
    res.json(companies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database query failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
