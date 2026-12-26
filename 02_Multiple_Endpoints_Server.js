'use strict';

const http = require('node:http');
const { URL } = require('node:url');

const PORT = Number(process.env.PORT) || 3000;


const routes = new Map([
  ['/home', 'Welcome to the home page'],
  ['/contact-us', 'Contact us'],
  ['/about', 'about us'],
]);

function createServer() {
  return http.createServer((request, response) => {
    
    if (request.method !== 'GET') {
      response.writeHead(405, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Allow': 'GET',
      });
      response.end('Method Not Allowed');
      return;
    }

    let pathname;
    try {
      
      pathname = new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname;
    } catch {
      response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Bad Request');
      return;
    }

    const pageContent = routes.get(pathname);

    if (pageContent === undefined) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Page not found');
      return;
    }

    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(pageContent);
  });
}

// Start the server only when this file is run directly.
// This also allows the test file to import createServer() without opening port 3000.
if (require.main === module) {
  const server = createServer();

  server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Available routes: /home, /contact-us, /about');
  });

  server.on('error', (error) => {
    console.error('Unable to start the server:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { createServer };
