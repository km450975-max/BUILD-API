require('dotenv').config();
const app = require('./src/app');

// Server configuration
const DEFAULT_PORT = parseInt(process.env.PORT) || 5000;

// Function to start server on available port
const startServer = (port, maxAttempts = 10) => {
  let currentPort = port;
  let attempts = 0;

  const tryStart = () => {
    if (attempts >= maxAttempts) {
      console.error(`❌ Error: Could not find an available port after ${maxAttempts} attempts`);
      process.exit(1);
      return;
    }

    const server = app.listen(currentPort, () => {
      if (currentPort !== DEFAULT_PORT) {
        console.log(`⚠️  Port ${DEFAULT_PORT} was in use. Using port ${currentPort} instead.`);
      }
      console.log(`✅ Server is running on port ${currentPort}`);
      console.log(`🌐 API Base URL: http://localhost:${currentPort}`);
      console.log(`\n📋 Available endpoints:`);
      console.log(`  - GET    /api/donors`);
      console.log(`  - GET    /api/beneficiaries`);
      console.log(`  - GET    /api/campaigns`);
      console.log(`  - GET    /api/donations`);
      console.log(`  - GET    /api/announcements`);
      console.log(`\n🚀 Server started successfully!\n`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        attempts++;
        currentPort++;
        console.log(`Port ${currentPort - 1} is in use, trying port ${currentPort}...`);
        tryStart();
      } else {
        console.error('❌ Server error:', err);
        process.exit(1);
      }
    });
  };

  tryStart();
};

// Start the server
startServer(DEFAULT_PORT);

module.exports = app;
