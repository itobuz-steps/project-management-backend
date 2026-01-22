import express from 'express';
import type { Router } from 'express';
import {
  inviteUsers,
  acceptUsersInvite,
} from '../controllers/inviteUserController';
import isAuthenticated from '../middlewares/isAuthenticated';

const inviteRouter: Router = express.Router();

inviteRouter.post('/email', inviteUsers);
inviteRouter.get('/join', isAuthenticated, acceptUsersInvite);

export default inviteRouter;
