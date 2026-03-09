const jwt = require('jsonwebtoken');

/**
 * Very simple mock authentication just to generate a standard JWT token for the challenge.
 */
function login(req, res) {
  const { username, password } = req.body;

  // Mock checking login
  if (username === 'admin' && password === 'admin') {
    const secret = process.env.JWT_SECRET || 'fallback-secret-key';
    const token = jwt.sign({ username, role: 'admin' }, secret, { expiresIn: '1h' });

    res.status(200).json({
      success: true,
      token
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials. Use admin:admin'
    });
  }
}

module.exports = { login };
