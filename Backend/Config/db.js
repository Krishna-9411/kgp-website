const sql = require("mssql");
require("dotenv").config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: Number(process.env.DB_PORT),

    options: {
        encrypt: true,
        trustServerCertificate: true
    },

    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

const pool = new sql.ConnectionPool(config)
    .connect()
    .then(connection => {
        console.log("SQL Server connected successfully");
        return connection;
    })
    .catch(error => {
        console.error("Database connection failed:", error);
        throw error;
    });

module.exports = { sql, pool };