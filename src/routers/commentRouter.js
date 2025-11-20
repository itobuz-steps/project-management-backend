import express from 'express';
import checkExist from '../middlewares/checkExist.js';

import {
  commentsCreateSchema,
  commentUpdateSchema,
} from '../validators/commentsValidators.js';
import CommentsService from '../services/CommentsService.js';
import CommentsController from '../controllers/CommentsController.js';
import validate from '../middlewares/validate.js';

const commentsRouter = express.Router();

const commentsService = new CommentsService();
const commentsController = new CommentsController(commentsService);

commentsRouter.get('/', commentsController.getCommentsByTasksId);
commentsRouter.post(
  '/',
  validate(commentsCreateSchema),
  checkExist,
  commentsController.createComments
);
commentsRouter.put(
  '/:id',
  validate(commentUpdateSchema),
  checkExist,
  commentsController.updateComments
);
commentsRouter.delete('/:id', commentsController.deleteComments);

export default commentsRouter;
