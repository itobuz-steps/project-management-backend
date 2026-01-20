import jwt from 'jsonwebtoken';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import UserService from '../services/UserService.js';
import { config } from '../config/config.ts';
import type { JwtPayload } from '../types/jwt.ts';

async function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.headers.authorization) {
      res.status(400);
      return next(new Error('Invalid Authorization Header'));
    }

    const token = req.headers.authorization.split(' ')[1];

    if (!token) {
      res.status(400);
      return next(new Error('Invalid Authorization Header'));
    }

    const isRefreshTokenRoute = req.originalUrl === '/auth/refresh-token';
    const refreshSecret = isRefreshTokenRoute
      ? config.JWT_REFRESH_KEY
      : config.JWT_ACCESS_KEY;

    const payload = jwt.verify(token, refreshSecret) as JwtPayload;

    const user = await new UserService().getUserById(payload.userId);

    if (!user) {
      return next(new Error('Invalid Token'));
    }
    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    res.status(401);
    next(err);
  }
}

export default isAuthenticated;
