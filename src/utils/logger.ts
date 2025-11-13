import pino from 'pino';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const currentFilePath = fileURLToPath(import.meta.url);
const currentDir = dirname(currentFilePath);
const projectRoot = join(currentDir, '..', '..');
const logsDir = join(projectRoot, 'logs');

if (!existsSync(logsDir)) {
  mkdirSync(logsDir, { recursive: true });
}

const transport = pino.transport({
  targets: [
    {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
      },
      level: 'info',
    },
    {
      target: 'pino/file',
      options: {
        destination: join(logsDir, 'app.log'),
        mkdir: true,
      },
      level: 'info',
    },
  ],
});

export const logger = pino(
  {
    level: 'info',
  },
  transport,
);
