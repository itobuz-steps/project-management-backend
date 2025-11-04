export default class ProjectController {
  constructor(projectService) {
    this.projectService = projectService;
  }

  async getAllProjects(_req, res, next) {
    try {
      const projects = await this.projectService.getAllProjects();

      res.json(projects);
    } catch (error) {
      next(error);
    }
  }

  async getProjectById(req, res, next) {
    try {
      const projectId = req.params.projectId;
      const project = this.projectService.getProjectById(projectId);

      if (!project) {
        res.status(404);
        return new Error('Project by given id not found');
      }
    } catch (error) {
      next(error);
    }
  }

  async updateProject(req, res, next) {
    try {
      await this.projectService.updateProject(req.params.id, req.body);
    } catch (error) {
      res.status(401);
      next(error);
    }
  }

  async createProject(req, res, next) {
    try {
      await this.projectService.createProject(req.body);
    } catch (error) {
      res.status(400);
      next(error);
    }
  }
}
