const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    status: 'OK', 
    message: 'Quantum Reality Weaver is running!',
    timestamp: new Date().toISOString()
  }));
});

const PORT = 3002;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🧠 Neural networks online`);
  console.log(`🎨 Psychedelic design engine ready`);
});
