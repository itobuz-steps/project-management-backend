import dotenv from 'dotenv';
import type { StringValue } from 'ms';

dotenv.config();

if (!process.env.MONGO_URI) {
  throw new Error('Mongo db connection string is not provided.');
}

if (!process.env.MAIL_SENDER) {
  throw new Error('Sender mail id is not provided');
}

if (!process.env.APP_PASSWORD) {
  throw new Error('App password is not provided');
}

if (!process.env.INVITE_USER_TOKEN_KEY) {
  throw new Error('Invite user token key is not provided');
}

export interface AppConfig {
  PORT: number;
  MONGO_URI: string;
  JWT_ACCESS_KEY: string;
  JWT_ACCESS_EXPIRATION: StringValue;
  JWT_REFRESH_KEY: string;
  JWT_REFRESH_EXPIRATION: StringValue;
  INVITE_USER_TOKEN_EXPIRATION_TIME: StringValue;
  INVITE_USER_TOKEN_KEY: string;
  MAIL_SENDER: string;
  APP_PASSWORD: string;
  OTP_EXPIRATION: number;
  PUBLIC_KEY?: string | undefined;
  PRIVATE_KEY?: string | undefined;
}

export const config = {
  PORT: Number(process.env.PORT) || 3001,
  MONGO_URI: process.env.MONGO_URI,
  JWT_ACCESS_KEY: process.env.JWT_SECRET_ACCESS_KEY || 'secret access key',
  JWT_ACCESS_EXPIRATION:
    (process.env.JWT_SECRET_ACCESS_EXPIRATION as StringValue) || '5m',
  JWT_REFRESH_KEY: process.env.JWT_SECRET_REFRESH_KEY || 'secret refresh key',
  JWT_REFRESH_EXPIRATION:
    (process.env.JWT_SECRET_REFRESH_EXPIRATION as StringValue) || '30d',
  INVITE_USER_TOKEN_EXPIRATION_TIME:
    (process.env.INVITE_USER_TOKEN_EXPIRATION_TIME as StringValue) || '1d',
  INVITE_USER_TOKEN_KEY: process.env.INVITE_USER_TOKEN_KEY,
  MAIL_SENDER: process.env.MAIL_SENDER,
  APP_PASSWORD: process.env.APP_PASSWORD,
  OTP_EXPIRATION: Number(process.env.OTP_EXPIRATION) || 5,
  PUBLIC_KEY: process.env.PUBLIC_KEY,
  PRIVATE_KEY: process.env.PRIVATE_KEY,
} as AppConfig;
