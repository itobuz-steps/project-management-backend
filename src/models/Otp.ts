import { Schema, model, Types } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const otpSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    value: {
      type: Number,
      required: true
    },
    expiry: {
      type: Date,
      required: true,
      default: () => new Date(Date.now() + 120 * 1000),
    },
  },
  {
    timestamps: true,
  }
);

export type OtpDocument = InferSchemaType<typeof otpSchema>;
const Otp = model < OtpDocument > ('Otp', otpSchema);

export default Otp;