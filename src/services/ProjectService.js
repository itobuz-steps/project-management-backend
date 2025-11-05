import Project from '../models/Project.js';

class ProjectService {
  async getAllProjects() {
    const projects = await Project.find();

    return projects;
  }

  async getProjectById(projectId) {
    const project = await Project.findById(projectId);

    return project;
  }

  async updateProject(projectId, projectUpdate = {}) {
    const project = await Project.findById(projectId);

    for (const [key, value] of Object.entries(projectUpdate)) {
      project[key] = value;
    }

    await project.save();

    return project;
  }

  async deleteProject(projectId) {
    const project = await Project.findByIdAndDelete(projectId);

    return project;
  }

  async createProject(project) {
    const newProject = new Project(project);

    await newProject.save();

    return newProject;
  }
}

export default ProjectService;
