import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  verified: { type: Boolean, default: false },
  profileImage: { type: String, default: null },
  projects: {
    type: [
      {
        type: mongoose.Types.ObjectId,
        ref: 'Project',
      },
    ],
    default: [],
  },
  inviteStatus: { type: String, default: null }, //pending,joined //useless
  role: { type: String, default: 'admin' },
});

const User = mongoose.model('User', userSchema);

export default User;
