import Sprint from '../models/Sprint.js';

class SprintService {
  async getAllSprint() {
    const sprints = await Sprint.find();

    return sprints;
  }

  async getSprintById(sprintId) {
    const sprint = await Sprint.findById(sprintId);

    return sprint;
  }

  async updateSprint(sprintId, sprintUpdate = {}) {
    const sprint = await Sprint.findById(sprintId);

    for (const [key, value] of Object.entries(sprintUpdate)) {
      sprint[key] = value;
    }

    await sprint.save();

    return sprint;
  }

  async deleteSprint(sprintId) {
    const sprint = await Sprint.findByIdAndDelete(sprintId);

    return sprint;
  }

  async createSprint(sprint) {
    const newSprint = new Sprint(sprint);

    await newSprint.save();

    return newSprint;
  }
}

export default SprintService;
