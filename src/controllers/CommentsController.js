export default class CommentsController {
  constructor(commentsService) {
    this.commentsService = commentsService;
  }

  getCommentsByTasksId = async (req, res, next) => {
    try {
      const { taskId } = req.params;
      const result = await this.commentsService.getCommentsByTasksId(taskId);

      res.json({
        success: true,
        result: result,
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  updateComments = async (req, res, next) => {
    try {
      const { id } = req.params;
      const commentUpdate = req.body;

      const result = await this.commentsService.updateComments(
        id,
        commentUpdate
      );

      res.json({
        success: true,
        result: result,
        message: 'comment updated successfully',
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  deleteComments = async (req, res, next) => {
    try {
      const { id } = req.params;
      const result = await this.commentsService.deleteComments(id);

      res.json({
        success: true,
        result: result,
        message: 'Comments Successfully deleted',
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  createComments = async (req, res, next) => {
    try {
      const comments = await this.commentsService.createComments(req.body);

      res.json({
        success: true,
        result: comments,
        message: 'Comments created successfully',
        userId: req.user?._id || null,
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };
}
