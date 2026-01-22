import { Schema, model, Types } from 'mongoose';
import type { Document } from 'mongoose';

export interface ISubscription extends Document {
  projectId?: Types.ObjectId;
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

const subscriptionSchema = new Schema<ISubscription>(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    endpoint: {
      type: String,
      required: true,
    },
    keys: {
      p256dh: {
        type: String,
        required: true,
      },
      auth: {
        type: String,
        required: true,
      },
    },
  },
  { timestamps: true }
);

const Subscription = model<ISubscription>('Subscription', subscriptionSchema);

export default Subscription;
