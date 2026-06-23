const { execSync } = require('child_process');

const ports = [5000, 5173];

ports.forEach(port => {
  try {
    const result = execSync(`netstat -ano | findstr :${port} | findstr LISTENING`, { encoding: 'utf8', stdio: 'pipe' });
    const lines = result.trim().split('\n');
    lines.forEach(line => {
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && pid !== '0') {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'pipe' });
          console.log(`Killed process on port ${port} (PID: ${pid})`);
        } catch (e) {}
      }
    });
  } catch (e) {}
});

console.log('Ports cleared. Starting servers...');
