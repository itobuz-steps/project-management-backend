import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import UserService from './UserService.js';
import ProjectService from './ProjectService.js';
import { config } from '../config/config.js';

let io = null;

export function setupSocketIo(server) {
  try {
    io = new Server(server, {
      cors: {
        origin: '*',
      },
    });
    io.on('connection', async (socket) => {
      try {
        console.log('A user is connected');
        const token = socket.handshake.auth.token;
        const payload = jwt.verify(token, config.JWT_ACCESS_KEY);
        const user = await new UserService().getUserById(payload.userId);
        const projects = await new ProjectService().getAllProjects(user._id);
        socket.join(projects.map((project) => project._id.toString()));
        console.log(projects);
      } catch (error) {
        console.log(error);
        socket.disconnect();
      }
    });
  } catch (error) {
    console.error(error);
  }
}

export async function notify(projectId, message) {
  await Notification.create({
    projectId,
    message,
    createdAt: Date.now(),
  });
  io.to(projectId).emit('notification', {
    projectId,
    message,
    timestamp: Date.now(),
  });
}
