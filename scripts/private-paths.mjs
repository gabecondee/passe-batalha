import { homedir } from 'node:os';
import { resolve } from 'node:path';

export const privateDirectory = resolve(process.env.PASSE_BATALHA_PRIVATE_DIR ||
  resolve(process.env.LOCALAPPDATA || resolve(homedir(), '.local', 'share'), 'PasseBatalha'));
