import mongoose from 'mongoose';

const storySchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
  },
  tasks: [
    {
      type: mongoose.Types.ObjectId,
      ref: 'Tasks',
    },
  ],
  storyPoint: {
    type: Number,
    default: 0,
  },
});

const Story = mongoose.model('Story', storySchema);

export default Story;
