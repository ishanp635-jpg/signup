const { spawn, exec } = require('child_process');
const path = require('path');
const http = require('http');

const ROOT_DIR = __dirname;
const BACKEND_DIR = path.join(ROOT_DIR, 'backend');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');

console.log('====================================================');
console.log('    BlockCert - Blockchain Verification System      ');
console.log('====================================================');
console.log('');

// 1. Start Backend
console.log('[1/3] Starting Backend API (Port 5000)...');
const backend = spawn('node', ['src/server.js'], {
  cwd: BACKEND_DIR,
  stdio: 'inherit',
  shell: true,
});

backend.on('error', (err) => {
  console.error('[Backend Error]:', err.message);
});

// 2. Start Frontend
console.log('[2/3] Starting Frontend Web Client (Port 5173)...');
const frontend = spawn('npx', ['vite'], {
  cwd: FRONTEND_DIR,
  stdio: 'inherit',
  shell: true,
});

frontend.on('error', (err) => {
  console.error('[Frontend Error]:', err.message);
});

// 3. Helper to open browser
function openBrowser(url) {
  const startCmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${startCmd} ${url}`);
}

// 4. Poll and open browser once frontend is reachable
console.log('[3/3] Waiting for servers to initialize...');
let browserOpened = false;

function checkFrontend() {
  if (browserOpened) return;

  const req = http.get('http://localhost:5173', (res) => {
    if (!browserOpened) {
      browserOpened = true;
      console.log('');
      console.log('====================================================');
      console.log('  SUCCESS! BlockCert is live.');
      console.log('  Opening http://localhost:5173 in your browser...');
      console.log('====================================================');
      console.log('');
      openBrowser('http://localhost:5173');
    }
  });

  req.on('error', () => {
    setTimeout(checkFrontend, 1000);
  });
}

setTimeout(checkFrontend, 1500);

// Cleanup on exit
process.on('SIGINT', () => {
  console.log('\nStopping all services...');
  backend.kill();
  frontend.kill();
  process.exit(0);
});
process.on('SIGTERM', () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
});
