import { Types } from 'mongoose';
import User from '../models/User.ts';
import type { UserDocument } from '../models/User.ts';
import Otp from '../models/Otp.ts';
import otpGenerator from 'otp-generator';
import { config } from '../config/config.ts';

type ObjectIdLike = string | Types.ObjectId;

export default class UserService {
  async createUser(
    name: string,
    email: string,
    password: string
  ): Promise<UserDocument> {
    const user = new User({ name, email, password });
    await user.save();
    return user;
  }

  async getUserById(userId: ObjectIdLike): Promise<UserDocument> {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async getUserByEmail(email: string): Promise<UserDocument> {
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async isVerified(userId: ObjectIdLike): Promise<boolean> {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }

    return user.verified;
  }

  async updatePassword(email: string, newPassword: string): Promise<void> {
    await User.findOneAndUpdate({ email }, { password: newPassword });
  }

  async verifyUser(email: string, otp: string): Promise<void> {
    await this.verifyOtp(email, otp);

    const user = await this.getUserByEmail(email);
    user.verified = true;

    await user.save();
  }

  async verifyOtp(email: string, otp: string): Promise<void> {
    const user = await this.getUserByEmail(email);

    const actualOtp = await Otp.findOne({ userId: user._id }).sort({
      createdAt: -1,
    });

    if (
      !actualOtp ||
      Number(otp) !== actualOtp.value ||
      actualOtp.expiry < new Date()
    ) {
      throw new Error('Invalid Otp');
    }
  }

  async resetPassword(
    email: string,
    otp: string,
    password: string
  ): Promise<void> {
    await this.verifyOtp(email, otp);
    await this.updatePassword(email, password);
  }

  async generateOtp(userId: ObjectIdLike): Promise<string> {
    const value = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    const otp = await Otp.create({
      userId,
      value,
      expiry: new Date(Date.now() + Number(config.OTP_EXPIRATION) * 60 * 1000),
    });

    return otp.value.toString();
  }
}
