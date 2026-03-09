require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`[Servidor] API de Gerenciamento de Pedidos rodando na porta ${PORT}`);
  console.log(`[Swagger] Documentação disponível em http://localhost:${PORT}/api-docs`);
});

process.on('unhandledRejection', (err) => {
  console.error(`[Erro Não Tratado] ${err.name}: ${err.message}`);
  server.close(() => {
    process.exit(1);
  });
});
