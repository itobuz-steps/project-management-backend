import express from 'express';
import TaskController from '../controllers/TaskController.js';
import TasksService from '../services/TasksServices.js';
import {
  tasksCreateValidator,
  tasksUpdateValidator,
} from '../validators/tasksValidator.js';
import validate from '../middlewares/validate.js';
import checkTaskExist from "../middlewares/checkTaskExist.js";

const taskRouter = express.Router();
const taskService = new TasksService();
const taskController = new TaskController(taskService);

taskRouter.get('/', taskController.getAllTasks);
taskRouter.get('/:id', checkTaskExist, taskController.getTaskById);
taskRouter.post('/', validate(tasksCreateValidator),taskController.createTask);
taskRouter.put('/:id', validate(tasksUpdateValidator),checkTaskExist, taskController.updateTask);
taskRouter.delete('/:id', checkTaskExist, taskController.deleteTask);

export default taskRouter;
