const path = require('node:path');

const appName = process.env.APP_NAME || 'bandos-panha-school';
const appDir = process.env.APP_DIR || '/var/www/bandos-panha-school';
const logDir = process.env.APP_LOG_DIR || path.join(appDir, 'logs');
const port = process.env.PORT || '3000';

module.exports = {
  apps: [
    {
      name: appName,
      cwd: appDir,
      script: 'node_modules/next/dist/bin/next',
      args: `start --port ${port}`,
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      time: true,
      max_memory_restart: process.env.APP_MAX_MEMORY || '512M',
      error_file: path.join(logDir, `${appName}.error.log`),
      out_file: path.join(logDir, `${appName}.out.log`),
      env: {
        NODE_ENV: 'production',
        NEXT_TELEMETRY_DISABLED: '1',
        PORT: port,
      },
      env_production: {
        NODE_ENV: 'production',
        NEXT_TELEMETRY_DISABLED: '1',
        PORT: port,
      },
    },
  ],
};
