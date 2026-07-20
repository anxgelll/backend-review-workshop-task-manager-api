require("dotenv").config();

const { Sequelize } = require("sequelize");

const connectionString =
  process.env.DATABASE_URL ||
  process.env.neonDB ||
  "postgres://localhost:5432/task_api";

const db = new Sequelize(connectionString, {
  logging: false,
  dialectOptions: process.env.DATABASE_URL
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : {},
  pool: {
    max: 5,
    min: 0,
    idle: 10000,
  },
});

module.exports = db;
