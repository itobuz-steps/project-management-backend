import express from 'express';
import ProjectController from '../controllers/ProjectController.js';
import ProjectService from '../services/ProjectService.js';
import {
  projectCreateValidator,
  projectUpdateValidator,
} from '../validators/projectValidator.js';
import validate from '../middlewares/validate.js';

const projectRouter = express.Router();
const projectService = new ProjectService();
const projects = new ProjectController(projectService);

projectRouter.get('/', projects.getAllProjects);
projectRouter.get('/:id', projects.getProjectById);
projectRouter.post(
  '/',
  validate(projectCreateValidator),
  projects.createProject
);
projectRouter.post(
  '/',
  validate(projectUpdateValidator),
  projects.updateProject
);

export default projectRouter;
