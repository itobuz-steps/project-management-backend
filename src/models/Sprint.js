import mongoose from 'mongoose';

const sprintSchema = new mongoose.Schema({
  name: {
    tyep: String,
    required: true,
  },
  key: {
    type: String,
    unique: true,
    required: true,
  },
  tasks: {
    type: [
      {
        type: mongoose.Types.ObjectId,
        ref: 'Project',
      },
    ],
    default: [],
  },
  dueDate: { type: Date, required: true },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  projectId: {
    type: mongoose.Types.ObjectId,
    ref: 'Project',
  },
});

const Sprint = mongoose.model('Sprint', sprintSchema);

export default Sprint;
