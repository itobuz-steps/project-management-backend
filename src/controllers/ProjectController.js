export default class ProjectController {
  constructor(projectService) {
    this.projectService = projectService;
  }

  getAllProjects = async (_req, res, next) => {
    try {
      const projects = await this.projectService.getAllProjects();

      res.json(projects);
    } catch (error) {
      next(error);
    }
  };

  getProjectById = async (req, res, next) => {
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
  };

  updateProject = async (req, res, next) => {
    try {
      await this.projectService.updateProject(req.params.id, req.body);
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  createProject = async (req, res, next) => {
    try {
      await this.projectService.createProject(req.body);
    } catch (error) {
      res.status(400);
      next(error);
    }
  };
}
