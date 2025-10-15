// backend/src/config/database.js
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("dashboard_db", "root", "password", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

sequelize
  .authenticate()
  .then(() => console.log("✅ DB connected"))
  .catch((err) => console.error("❌ DB connection failed:", err));

module.exports = sequelize;
