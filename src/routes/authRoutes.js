const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');

// Rota para autenticação e geração do token JWT
router.post('/login', login);

module.exports = router;
