import express from 'express';
import multer from 'multer';
import path from 'path';

import AuthController from '../controllers/AuthController.ts';
import UserService from '../services/UserService.js';
import validate from '../middlewares/validate.ts';
import {
  userLoginValidator,
  userSignupValidator,
} from '../validators/userValidator.js';
import isAuthenticated from '../middlewares/isAuthenticated.ts';
import type { Request } from 'express';

const storage = multer.diskStorage({
  destination: 'uploads/profile',
  filename: function (req: Request, file, cb) {
    const uniqueSuffix =
      Date.now() + '-' + Math.random().toString(36).substring(2, 15);
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext);

    cb(null, `${basename}_${uniqueSuffix}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 500000 } });

const userService = new UserService();
const authController = new AuthController(userService);
const authRouter = express.Router();

authRouter.post(
  '/signup',
  validate(userSignupValidator),
  authController.signup
);
authRouter.post('/login', validate(userLoginValidator), authController.login);
authRouter.post('/verify', authController.verify);
authRouter.post('/forgot-password', authController.resetPassword);
authRouter.post('/send-otp', authController.sendOtp);
authRouter.get('/refresh-token', isAuthenticated, authController.refreshToken);
authRouter.post(
  '/user-update',
  isAuthenticated,
  upload.single('profileImage'),
  authController.updateUser
);
authRouter.get('/user', isAuthenticated, authController.getUser);

export default authRouter;
