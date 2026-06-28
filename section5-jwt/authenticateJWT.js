
const jwt = require("jsonwebtoken");

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  // The header must look like: "Bearer <token>"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or malformed token" });
  }

  // Extract just the token part (after "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // Verify the token signature and check it hasn't expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");

    // Attach the decoded user data to req so route handlers can use it
    req.user = decoded;

    next(); // Token is valid — continue to the route handler
  } catch (err) {
    // Covers: invalid signature, expired token, malformed token
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateJWT;