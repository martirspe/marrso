export type AppEnvironment = 'development' | 'test' | 'staging' | 'production';

export interface ServerEnvironment {
  appEnv: AppEnvironment;
  nodeEnv: 'development' | 'test' | 'production';
  port: number;
  sesRegion?: string;
  contactFromEmail?: string;
  contactToEmail?: string;
}

/** Validate deployment configuration without including values in errors. */
export function validateServerEnv(env: NodeJS.ProcessEnv): ServerEnvironment {
  const nodeEnv = env['NODE_ENV']?.trim() || 'development';
  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('NODE_ENV must be development, test or production.');
  }

  // Existing production deployments use NODE_ENV alone. Keep that path during adoption.
  const appEnv = env['APP_ENV']?.trim() || nodeEnv;
  if (!['development', 'test', 'staging', 'production'].includes(appEnv)) {
    throw new Error('APP_ENV must be development, test, staging or production.');
  }
  if ((appEnv === 'staging' || appEnv === 'production') && nodeEnv !== 'production') {
    throw new Error('NODE_ENV must be production when APP_ENV is staging or production.');
  }
  if (appEnv === 'test' && nodeEnv !== 'test') {
    throw new Error('NODE_ENV must be test when APP_ENV is test.');
  }

  const portText = env['PORT']?.trim() || '4000';
  if (!/^\d+$/.test(portText)) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }
  const port = Number(portText);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  const awsRegion = env['AWS_REGION']?.trim() || undefined;
  const sesRegionAlias = env['SES_REGION']?.trim() || undefined;
  if (awsRegion && sesRegionAlias && awsRegion !== sesRegionAlias) {
    throw new Error('AWS_REGION and SES_REGION conflict. Configure only one region.');
  }
  const sesRegion = sesRegionAlias || awsRegion;
  const contactFromEmail = env['CONTACT_FROM_EMAIL']?.trim() || undefined;
  const contactToEmail = env['CONTACT_TO_EMAIL']?.trim() || undefined;
  if (appEnv === 'production' || appEnv === 'staging') {
    for (const [name, value] of [
      ['AWS_REGION or SES_REGION', sesRegion],
      ['CONTACT_FROM_EMAIL', contactFromEmail],
      ['CONTACT_TO_EMAIL', contactToEmail],
    ]) {
      if (!value) throw new Error(`${name} is required in ${appEnv}.`);
    }
  }
  for (const [name, value] of [
    ['CONTACT_FROM_EMAIL', contactFromEmail],
    ['CONTACT_TO_EMAIL', contactToEmail],
  ]) {
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      throw new Error(`${name} must be an email address.`);
    }
  }

  return {
    appEnv: appEnv as AppEnvironment,
    nodeEnv: nodeEnv as ServerEnvironment['nodeEnv'],
    port,
    sesRegion,
    contactFromEmail,
    contactToEmail,
  };
}
