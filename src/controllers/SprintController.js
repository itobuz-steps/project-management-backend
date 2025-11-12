export default class SprintController {
  constructor(sprintService) {
    this.sprintService = sprintService;
  }

  getAllSprints = async (_req, res, next) => {
    try {
      const sprints = await this.sprintService.getAllSprints();

      res.json(sprints);
    } catch (error) {
      next(error);
    }
  };

  getSprintByProjectId = async (req, res, next) => {
    try {
      const userId = req.user._id;
      const projectId = req.query.projectId;

      const sprints = await this.sprintService.getSprintByProjectId(userId, projectId);

      res.json(sprints);
    } catch (error) {
      next(error);
    }
  }

  getSprintById = async (req, res, next) => {
    try {
      const sprintId = req.params.id;
      const sprint = await this.sprintService.getSprintById(sprintId);

      if (!sprint) {
        res.status(404);
        return next(new Error('sprint by given id not found'));
      }

      res.json({
        success: true,
        result: sprint,
      });
    } catch {
      res.status(404);
      next(new Error('sprint by given id not found'));
    }
  };

  updateSprint = async (req, res, next) => {
    try {
      const sprint = await this.sprintService.updateSprint(
        req.params.id,
        req.body
      );

      res.json({
        success: true,
        result: sprint,
        message: 'sprint updated successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  deleteSprint = async (req, res, next) => {
    try {
      const sprint = await this.sprintService.deleteProject(req.params.id);
      if (!sprint) {
        res.status(404);
        return next(new Error('sprint by given id not found'));
      }

      res.json({
        success: true,
        result: sprint,
        message: 'sprint successfully deleted',
      });
    } catch {
      res.status(404);
      next(new Error('sprint by given id not found'));
    }
  };

  createSprint = async (req, res, next) => {
    try {
      const sprint = await this.sprintService.createSprint(req.body);

      res.json({
        success: true,
        result: sprint,
        message: 'sprint created successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

}
