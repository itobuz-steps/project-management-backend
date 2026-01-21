import { Types } from 'mongoose';
import Sprint from '../models/Sprint.ts';
import type { SprintDocument } from '../models/Sprint.ts';
import Project from '../models/Project.ts';

type ObjectIdLike = string | Types.ObjectId;

class SprintService {
  async getAllSprint(): Promise<SprintDocument[]> {
    return Sprint.find();
  }

  async getSprintById(
    userId: ObjectIdLike,
    sprintId: ObjectIdLike
  ): Promise<SprintDocument> {
    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      throw new Error('Sprint not found');
    }

    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return sprint;
  }

  async getSprintByProjectId(
    userId: ObjectIdLike,
    projectId: ObjectIdLike
  ): Promise<SprintDocument[]> {
    const project = await Project.findOne({
      _id: projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Sprint.find({ projectId });
  }

  async updateSprint(
    userId: ObjectIdLike,
    sprintId: ObjectIdLike,
    sprintUpdate: Partial<Record<string, unknown>> = {}
  ): Promise<SprintDocument | null> {
    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      throw new Error('Sprint not found');
    }

    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Sprint.findByIdAndUpdate(sprintId, sprintUpdate, { new: true });
  }

  async addTasksIntoSprint(
    userId: ObjectIdLike,
    sprintId: ObjectIdLike,
    sprintTasks: ObjectIdLike[]
  ): Promise<SprintDocument | null> {
    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      throw new Error('Sprint not found');
    }

    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Sprint.findByIdAndUpdate(
      sprintId,
      { $push: { tasks: { $each: sprintTasks } } },
      { new: true }
    );
  }

  async removeTaskFromSprint(
    userId: ObjectIdLike,
    sprintId: ObjectIdLike,
    taskId: ObjectIdLike
  ): Promise<SprintDocument | null> {
    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      throw new Error('Sprint not found');
    }

    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Sprint.findByIdAndUpdate(
      sprintId,
      { $pull: { tasks: taskId } },
      { new: true }
    );
  }

  async deleteSprint(
    userId: ObjectIdLike,
    sprintId: ObjectIdLike
  ): Promise<SprintDocument | null> {
    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      throw new Error('Sprint not found');
    }

    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Sprint.findByIdAndDelete(sprintId);
  }

  async createSprint(
    userId: ObjectIdLike,
    sprint: {
      projectId: ObjectIdLike;
      name: string;
      startDate?: Date;
      endDate?: Date;
    }
  ): Promise<SprintDocument> {
    const project = await Project.findOne({
      _id: sprint.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const newSprint = new Sprint({
      ...sprint,
      key: `${project.prefix}-sprint-${project.sprintCount + 1}`,
    });

    project.sprintCount += 1;

    await newSprint.save();
    await project.save();

    return newSprint;
  }
}

export default SprintService;
