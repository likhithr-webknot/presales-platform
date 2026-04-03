import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  APP_NAME: z.string().min(1).default('Presales Orchestrator'),
  APP_ENV: z.string().min(1).default('local'),
  APP_URL: z.string().url().default('http://localhost:3000'),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  DATABASE_URL: z.string().min(1),
  DIRECT_DATABASE_URL: z.string().min(1).optional(),
  AUTH_TRUST_HOST: z.coerce.boolean().default(true),
  AUTH_SECRET: z.string().min(1).optional(),
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
  GOOGLE_HOSTED_DOMAIN: z.string().min(1).default('webknot.com'),
  UPLOAD_STORAGE_DRIVER: z.enum(['s3', 'local']).default('s3'),
  UPLOAD_MAX_FILE_SIZE_MB: z.coerce.number().int().positive().default(25),
  JOB_QUEUE_DRIVER: z.enum(['database']).default('database'),
  DEFAULT_NOTIFICATION_CHANNEL: z.enum(['in_app', 'email']).default('in_app'),
  AWS_REGION: z.string().min(1).default('ap-south-1'),
  AWS_S3_BUCKET: z.string().min(1).optional(),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  APP_NAME: process.env.APP_NAME,
  APP_ENV: process.env.APP_ENV,
  APP_URL: process.env.APP_URL,
  PORT: process.env.PORT,
  LOG_LEVEL: process.env.LOG_LEVEL,
  DATABASE_URL: process.env.DATABASE_URL,
  DIRECT_DATABASE_URL: process.env.DIRECT_DATABASE_URL,
  AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST,
  AUTH_SECRET: process.env.AUTH_SECRET,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_HOSTED_DOMAIN: process.env.GOOGLE_HOSTED_DOMAIN,
  UPLOAD_STORAGE_DRIVER: process.env.UPLOAD_STORAGE_DRIVER,
  UPLOAD_MAX_FILE_SIZE_MB: process.env.UPLOAD_MAX_FILE_SIZE_MB,
  JOB_QUEUE_DRIVER: process.env.JOB_QUEUE_DRIVER,
  DEFAULT_NOTIFICATION_CHANNEL: process.env.DEFAULT_NOTIFICATION_CHANNEL,
  AWS_REGION: process.env.AWS_REGION,
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET,
});

export type AppEnv = typeof env;
