const jwt = require('jsonwebtoken');

/**
 * Gera um token admin fake para validar rotas do projeto
 */
function login(req, res) {
  const { username, password } = req.body;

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
      message: 'Use admin:admin'
    });
  }
}

module.exports = { login };
