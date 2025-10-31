import bcrypt from 'bcrypt';
import otpGenerator from "otp-generator";
// import nodemailer from 'nodemailer';
// import tokenGenerator from '../utils/tokenGenerator.js';
// import { env } from '../config/config.js';
import { sendVerificationMail } from '../services/sendVerificationMail.js';

export default class AuthController {
  constructor(userService) {
    this.userService = userService;
  }
  signup = async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      let user;

      try {
        user = await this.userService.getUserByEmail(email);

        if (user.verified) {
          return next(new Error('User with the given email already exist'));
        }

        this.userService.updatePassword(email, hashedPassword);
      } catch {
        user = await this.userService.createUser(name, email, hashedPassword);
      }

      const otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      })

      await sendVerificationMail(email, otp);

      res.status(200).json({
        success: true,
      });
    } catch (err) {
      res.status(400);
      next(err);
    }
  };
}