import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_ACCESS_KEY: process.env.JWT_SECRET_ACCESS_KEY,
  JWT_ACCESS_EXPIRATION: process.env.JWT_SECRET_ACCESS_EXPIRATION,
  JWT_REFRESH_KEY: process.env.JWT_SECRET_REFRESH_KEY,
  JWT_REFRESH_EXPIRATION: process.env.JWT_SECRET_REFRESH_EXPIRATION,
  MAIL_SENDER: process.env.MAIL_SENDER,
  APP_PASSWORD: process.env.APP_PASSWORD,
  OTP_EXPIRATION: process.env.OTP_EXPIRATION,
}