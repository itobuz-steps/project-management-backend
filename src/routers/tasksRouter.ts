import express from 'express';
import path from 'path';
import multer from 'multer';

import TaskController from '../controllers/TaskController.ts';
import TasksService from '../services/TasksServices.ts';
import {
  tasksCreateValidator,
  tasksUpdateValidator,
} from '../validators/tasksValidator.ts';
import validate from '../middlewares/validate.ts';
import checkExist from '../middlewares/checkExist.ts';
import Tasks from '../models/Tasks.ts';

const storage = multer.diskStorage({
  destination: 'uploads/attachments',
  filename: function (req, file, cb) {
    const uniqueSuffix =
      Date.now() + '-' + Math.random().toString(36).substring(2, 15);
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext);

    cb(null, `${basename}_${uniqueSuffix}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 2000000 } });

const taskRouter = express.Router();
const taskService = new TasksService();
const taskController = new TaskController(taskService);

taskRouter.get('/users/batch', taskController.getMultipleUsers);
taskRouter.get('/', taskController.getAllTasks);
taskRouter.get('/me', taskController.getallUserTasks);
taskRouter.get('/user/:id', taskController.getUserDetailsById);
taskRouter.get('/:id', checkExist(Tasks), taskController.getTaskById);
taskRouter.post(
  '/',
  upload.array('attachments', 5),
  validate(tasksCreateValidator),
  taskController.createTask
);
taskRouter.put(
  '/:id',
  validate(tasksUpdateValidator),
  checkExist(Tasks),
  taskController.updateTask
);
taskRouter.delete('/:id', checkExist(Tasks), taskController.deleteTask);
taskRouter.get('/projectId/:id', taskController.taskOfProjectId);

export default taskRouter;
