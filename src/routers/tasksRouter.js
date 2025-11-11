import express from 'express';
import TaskController from '../controllers/TaskController.js';
import TasksService from '../services/TasksServices.js';
import {
  tasksCreateValidator,
  tasksUpdateValidator,
} from '../validators/tasksValidator.js';
import validate from '../middlewares/validate.js';
import checkExist from '../middlewares/checkExist.js';
import Tasks from '../models/Tasks.js';
import CommentsController from '../controllers/CommentsController.js';
import CommentsService from '../services/CommentsService.js';
import {
  commentsCreateSchema,
  commentUpdateSchema,
} from '../validators/commentsValidators.js';

const taskRouter = express.Router();
const taskService = new TasksService();
const taskController = new TaskController(taskService);

const commentsService = new CommentsService();
const commentsController = new CommentsController(commentsService);

taskRouter.get('/', taskController.getAllTasks);
taskRouter.get('/:id', checkExist(Tasks), taskController.getTaskById);
taskRouter.post('/', validate(tasksCreateValidator), taskController.createTask);
taskRouter.put(
  '/:id',
  validate(tasksUpdateValidator),
  checkExist(Tasks),
  taskController.updateTask
);
taskRouter.delete('/:id', checkExist(Tasks), taskController.deleteTask);

taskRouter.get(
  '/:id/comments',
  checkExist(Tasks),
  commentsController.getCommentsByTasksId
);
taskRouter.post(
  '/:id/comments',
  checkExist(Tasks),
  validate(commentsCreateSchema),
  commentsController.createComments
);
taskRouter.put(
  '/:id/comments',
  validate(commentUpdateSchema),
  commentsController.updateComments
);
taskRouter.delete('/:id/comments', commentsController.deleteComments);
taskRouter.get('/user/:id', taskController.getUserDetailsById);

export default taskRouter;
