import express from 'express';
import TaskController from '../controllers/TaskController.js';
import TasksService from '../services/TasksServices.js';
import {
  tasksCreateValidator,
  tasksUpdateValidator,
} from '../validators/tasksValidator.js';
import validate from '../middlewares/validate.js';

const taskRouter = express.Router();
const taskService = new TasksService();
const taskController = new TaskController(taskService);

taskRouter.get('/', taskController.getAllTasks);
taskRouter.get('/:id', taskController.getTaskById);
taskRouter.post('/', validate(tasksCreateValidator), taskController.createTask);
taskRouter.put(
  '/:id',
  validate(tasksUpdateValidator),
  taskController.updateTask
);
taskRouter.delete('/:id', taskController.deleteTask);

export default taskRouter;
