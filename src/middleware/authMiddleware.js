const { verify } = require("../utils/jwt");
const { User } = require("../models/index");

async function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verify(token);

    // Fetch user from database (minimal fields)
    const user = await User.findByPk(payload.id, {
      attributes: ["id", "name", "email"],
    });

    if (!user) return res.status(401).json({ error: "Invalid token user" });

    req.user = user; // Attach user to request
    next();
  } catch (err) {
    console.error("Auth Middleware Error:", err);
    return res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = auth;
