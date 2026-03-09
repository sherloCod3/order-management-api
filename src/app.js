const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const { errorMiddleware } = require('./middlewares/errorMiddleware');

const app = express();

// Body parser
app.use(express.json());

// Load Swagger document
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yml'));

// Swagger route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Mount routers
app.use('/auth', authRoutes);
app.use('/order', orderRoutes);

// Catch-all route to handle 404s cleanly
app.all('*', (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Can't find ${req.originalUrl} on this server!`
  });
});

// Use global error middleware
app.use(errorMiddleware);

module.exports = app;
