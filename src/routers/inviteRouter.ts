import express from 'express';
import type { Router } from 'express';
import {
  inviteUsers,
  acceptUsersInvite,
} from '../controllers/inviteUserController.ts';
import isAuthenticated from '../middlewares/isAuthenticated.ts';

const inviteRouter: Router = express.Router();

inviteRouter.post('/email', inviteUsers);
inviteRouter.get('/join', isAuthenticated, acceptUsersInvite);

export default inviteRouter;
