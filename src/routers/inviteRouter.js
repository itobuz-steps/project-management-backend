import express from 'express';
import {
  inviteUsers,
  acceptUsersInvite,
} from '../controllers/inviteUserController.js';

const inviteRouter = express.Router();

inviteRouter.post('/email', inviteUsers);
inviteRouter.get('/join', acceptUsersInvite);

export default inviteRouter;
