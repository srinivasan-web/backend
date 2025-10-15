// backend/src/utils/jwt.js
const jwt = require("jsonwebtoken");

// Use an env variable in production for secret
const SECRET = process.env.JWT_SECRET || "secret123";

function sign(payload) {
  // payload = { id: user.id, name: user.name }
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

function verify(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    throw new Error("Invalid token");
  }
}

module.exports = { sign, verify };
