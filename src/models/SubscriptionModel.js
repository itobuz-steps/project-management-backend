import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.ref.ObjectId,
    ref: 'Project',
  },
  endpoints: 'String',
  keys: {
    p256dh: String,
    auth: String,
  },
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;
