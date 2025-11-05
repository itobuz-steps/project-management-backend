import Story from '../models/Story.js';

class StoryService {
  async getAllStory() {
    const story = await Story.find();

    return story;
  }

  async getStoryById(id) {
    const story = await Story.findById(id);

    return story;
  }

  async getStoryByProjectId(projectId) {
    const story = await Story.find({ projectId });

    return story;
  }

  async updateStory(id, storyUpdate = {}) {
    const story = await Story.findById(id);

    for (const [key, value] of Object.entries(storyUpdate)) {
      story[key] = value;
    }
    await story.save();

    return story;
  }

  async deleteStory(id) {
    const story = await Story.findByIdAndDelete(id);

    return story;
  }

  async createStory(story) {
    const newStory = new Story(story);

    await newStory.save();

    return newStory;
  }
}

export default StoryService;
