import jwt from 'jsonwebtoken';
import type { SignOptions, Secret } from 'jsonwebtoken';

interface JwtPayload {
  userId: string;
  email: string;
}

export default function tokenGenerator(
  userId: string,
  email: string,
  secretKey: string,
  expiresIn: SignOptions['expiresIn']
): string {
  const payload: JwtPayload = { userId, email };

  const options: SignOptions = {};
  if (expiresIn !== undefined) {
    options.expiresIn = expiresIn;
  }

  return jwt.sign(payload, secretKey, options);
}
