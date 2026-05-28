require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/db');
const { initGemini } = require('./config/gemini');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await testConnection();
  initGemini();

  app.listen(PORT, () => {
    console.log(`\n🚀 SuperPrep API running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health\n`);
  });
};

startServer();
