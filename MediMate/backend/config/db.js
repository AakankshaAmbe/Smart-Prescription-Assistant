
const { Pool } = require('pg');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({
    path: path.resolve(__dirname, '../../.env.txt')
});

// Production: Render DATABASE_URL
// Local: DB_USER, DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT

let pool;

if (process.env.DATABASE_URL) {
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false
        }
    });
} else {
    pool = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT
    });
}

// Handle database errors
pool.on('error', (err) => {
    console.error('Unexpected error on idle client:', err.message);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool
};
