import mongoose from 'mongoose';

const sprintSchema = new mongoose.Schema({
  // name: {
  //   type: String,
  //   required: true,
  // },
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
  dueDate: { type: Date },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  storyPoint: {
    type: Number,
    default: 0,
  },
  projectId: {
    type: mongoose.Types.ObjectId,
    ref: 'Project',
  },
},
  {
    timestamps: true,
  }
);

const Sprint = mongoose.model('Sprint', sprintSchema);

export default Sprint;
