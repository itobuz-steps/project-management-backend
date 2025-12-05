import jwt from 'jsonwebtoken';

export default function tokenGenerator(userId, secretKey, expiresIn) {
  const token = jwt.sign({ userId }, secretKey, { expiresIn });

  return token;
}
