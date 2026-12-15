import { loadEnvFile } from 'node:process';
import { validateServerEnv } from '../src/server-env.mts';

const envFile = process.argv.slice(2).find((arg) => arg.startsWith('--env-file='));
const modeArg = process.argv.slice(2).find((arg) => arg.startsWith('--mode='));

try {
  if (envFile) loadEnvFile(envFile.slice('--env-file='.length));
  if (modeArg) {
    const mode = modeArg.slice('--mode='.length);
    if (!['development', 'test', 'staging', 'production'].includes(mode)) {
      throw new Error('--mode must be development, test, staging or production.');
    }
    const nodeMode = mode === 'staging' ? 'production' : mode;
    if (process.env['APP_ENV'] && process.env['APP_ENV'] !== mode) {
      throw new Error('APP_ENV conflicts with --mode.');
    }
    if (process.env['NODE_ENV'] && process.env['NODE_ENV'] !== nodeMode) {
      throw new Error('NODE_ENV conflicts with --mode.');
    }
    process.env['APP_ENV'] = mode;
    process.env['NODE_ENV'] = nodeMode;
  }
  const config = validateServerEnv(process.env);
  console.log(`Environment valid for ${config.appEnv}.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Invalid environment configuration.');
  process.exitCode = 1;
}
