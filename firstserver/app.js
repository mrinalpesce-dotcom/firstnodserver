const http = require('http');

const startServer = (port) => {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from nodemon-enabled server!\n');
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = port + 1;
      console.log(`Port ${port} is busy, retrying on ${nextPort}`);
      startServer(nextPort);
      return;
    }

    console.error(error);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
};

const preferredPort = Number(process.env.PORT) || 8005;
startServer(preferredPort);