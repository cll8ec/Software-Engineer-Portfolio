const path = require('node:path');
const express = require('express');

const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

  app.get('/', (_req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = { createApp, PUBLIC_DIR, PORT, HOST };
