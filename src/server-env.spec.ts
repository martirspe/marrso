import { describe, expect, it } from 'vitest';
import { validateServerEnv } from './server-env.mjs';

describe('validateServerEnv', () => {
  const production = {
    APP_ENV: 'production',
    NODE_ENV: 'production',
    AWS_REGION: 'us-east-1',
    CONTACT_FROM_EMAIL: 'from@example.com',
    CONTACT_TO_EMAIL: 'to@example.com',
  };

  it('accepts a valid production configuration', () => {
    expect(validateServerEnv(production)).toMatchObject({ appEnv: 'production', port: 4000 });
  });

  it('preserves NODE_ENV-only production during adoption', () => {
    const { APP_ENV: _ignored, ...legacy } = production;
    expect(validateServerEnv(legacy).appEnv).toBe('production');
  });

  it('rejects conflicting region aliases without exposing their values', () => {
    expect(() => validateServerEnv({ ...production, SES_REGION: 'eu-west-1' })).toThrow(
      'AWS_REGION and SES_REGION conflict.',
    );
  });

  it('rejects missing production contact configuration', () => {
    expect(() => validateServerEnv({ ...production, CONTACT_TO_EMAIL: '' })).toThrow(
      'CONTACT_TO_EMAIL is required in production.',
    );
  });

  it('requires Node production mode in staging', () => {
    expect(() =>
      validateServerEnv({ ...production, APP_ENV: 'staging', NODE_ENV: 'development' }),
    ).toThrow('NODE_ENV must be production');
  });
});
