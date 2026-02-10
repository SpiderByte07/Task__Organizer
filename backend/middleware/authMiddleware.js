const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "a-very-bad-secret-key";

module.exports = function (req, res, next) {
  // 1. Get token from header
  const token = req.header('x-auth-token'); // This is the header we'll use

  // 2. Check if no token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // 3. Verify token
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // 4. If valid, add the user's ID to the request object
    // The 'payload' we created during login was { user: { id: ... } }
    req.user = decoded.user;
    
    // 5. Call the next function in the chain (i.e., the actual API route)
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};