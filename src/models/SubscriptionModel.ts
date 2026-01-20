import { Schema, model, Types } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const subscriptionSchema = new Schema(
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
export type SubscriptionDocument = InferSchemaType<typeof subscriptionSchema>;
const Subscription = model<SubscriptionDocument>(
  'Subscription',
  subscriptionSchema
);
export default Subscription;
