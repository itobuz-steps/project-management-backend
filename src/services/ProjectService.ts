import { Types } from 'mongoose';
import Project from '../models/Project.ts';
import type { IProject } from '../models/Project.ts';
import User from '../models/User.ts';
import type { UserDocument } from '../models/User.ts';

type ObjectIdLike = string | Types.ObjectId;

interface CreateProjectDTO {
  name: string;
  description?: string;
}

export default class ProjectService {
  async getAllProjects(userId: ObjectIdLike): Promise<IProject[]> {
    return Project.find({
      'members.user': userId,
    });
  }

  async getProjectById(
    userId: ObjectIdLike,
    projectId: ObjectIdLike
  ): Promise<IProject | null> {
    return Project.findOne({
      _id: projectId,
      'members.user': userId,
    });
  }

  async updateProject(
    userId: ObjectIdLike,
    projectId: ObjectIdLike,
    projectUpdate: Partial<IProject> = {}
  ): Promise<IProject | null> {
    return Project.findOneAndUpdate(
      {
        _id: projectId,
        'members.user': userId,
        'members.role': 'admin',
      },
      projectUpdate,
      { new: true }
    );
  }

  async deleteProject(
    userId: ObjectIdLike,
    projectId: ObjectIdLike
  ): Promise<IProject | null> {
    return Project.findOneAndDelete({
      _id: projectId,
      'members.user': userId,
      'members.role': 'admin',
    });
  }

  async createProject(
    userId: ObjectIdLike,
    project: CreateProjectDTO
  ): Promise<IProject> {
    const prefix = project.name
      .split(' ')
      .map((word) => word?.[0]?.toUpperCase() || '')
      .join('');

    const newProject = new Project({
      ...project,
      memberLead: userId,
      members: [{ user: userId, role: 'admin' }],
      prefix,
    });

    await newProject.save();
    return newProject;
  }

  async getUserById(userId: ObjectIdLike): Promise<UserDocument> {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async getUserByProjectId(projectId: ObjectIdLike): Promise<IProject | null> {
    return Project.findById(projectId).populate(
      'members.user',
      'name email profileImage onlineStatus'
    );
  }

  async getProjectsByUserId(userId: ObjectIdLike): Promise<IProject[]> {
    return Project.find({
      'members.user': userId,
    });
  }
}
