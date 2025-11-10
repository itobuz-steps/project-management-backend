export default class ProjectController {
  constructor(projectService) {
    this.projectService = projectService;
  }

  getAllProjects = async (_req, res, next) => {
    try {
      const projects = await this.projectService.getAllProjects();

      res.json({
        success: true,
        result: projects,
        userId: _req.user?._id || null,
      });
    } catch (error) {
      next(error);
    }
  };

  getProjectById = async (req, res, next) => {
    try {
      const projectId = req.params.id;
      const project = await this.projectService.getProjectById(projectId);

      if (!project) {
        res.status(404);
        return next(new Error('Project by given id not found'));
      }

      res.json({
        success: true,
        result: project,
        userId: req.user?._id || null,
      });
    } catch {
      res.status(404);
      next(new Error('Project by given id not found'));
    }
  };

  updateProject = async (req, res, next) => {
    try {
      const project = await this.projectService.updateProject(
        req.params.id,
        req.body
      );

      res.json({
        success: true,
        result: project,
        message: 'Project updated successfully',
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  deleteProject = async (req, res, next) => {
    try {
      const project = await this.projectService.deleteProject(req.params.id);
      if (!project) {
        res.status(404);
        return next(new Error('Project by given id not found'));
      }

      res.json({
        success: true,
        result: project,
        message: 'Project successfully deleted',
        userId: req.user?._id || null,
      });
    } catch {
      res.status(404);
      next(new Error('Project by given id not found'));
    }
  };

  createProject = async (req, res, next) => {
    try {
      const project = await this.projectService.createProject(req.body);

      res.json({
        success: true,
        result: project,
        message: 'Project created successfully',
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };
}
