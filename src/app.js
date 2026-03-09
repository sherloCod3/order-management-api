const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const { errorMiddleware } = require('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/auth', authRoutes);
app.use('/order', orderRoutes);

// Fallback 404
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `A rota ${req.originalUrl} não foi encontrada no servidor.`
  });
});

app.use(errorMiddleware);

module.exports = app;
