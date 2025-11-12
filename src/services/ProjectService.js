import Project from '../models/Project.js';

class ProjectService {
  async getAllProjects(userId) {
    const projects = await Project.find({ members: { user: userId } });

    return projects;
  }

  async getProjectById(userId, projectId) {
    const project = await Project.find({
      _id: projectId,
      members: userId,
    });

    return project;
  }

  async updateProject(userId, projectId, projectUpdate = {}) {
    const project = await Project.findOneAndUpdate(
      {
        _id: projectId,
        members: userId,
      },
      projectUpdate
    );

    return project;
  }

  async deleteProject(userId, projectId) {
    const project = await Project.findOneAndDelete({
      _id: projectId,
      members: userId,
    });

    return project;
  }

  async createProject(userId, project) {
    const newProject = new Project({
      ...project,
      memberLead: userId,
      members: { user: userId, role: 'admin' },
    });

    await newProject.save();

    return newProject;
  }
}

export default ProjectService;
