import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import { Server as HttpServer } from 'http';

import UserService from './UserService.ts';
import ProjectService from './ProjectService.ts';
import { config } from '../config/config.ts';
import User from '../models/User.ts';
import { Types } from 'mongoose';

type ObjectIdLike = string | Types.ObjectId;

interface AuthPayload extends JwtPayload {
  userId: ObjectIdLike;
}

let io: Server | null = null;

export function setupSocketIo(server: HttpServer): void {
  try {
    io = new Server(server, {
      cors: {
        origin: '*',
      },
    });

    io.on('connection', async (socket: Socket) => {
      try {
        console.log('A user is connected');

        const token = socket.handshake.auth?.token as string | undefined;
        if (!token) {
          throw new Error('Authentication token missing');
        }

        const payload = jwt.verify(token, config.JWT_ACCESS_KEY) as AuthPayload;

        const user = await new UserService().getUserById(payload.userId);

        const projects = await new ProjectService().getAllProjects(user._id);

        // Join all project rooms
        const projectRoomIds = projects.map((project) => project._id as string);
        socket.join(projectRoomIds);

        // Update user status
        await User.findByIdAndUpdate(user._id, {
          onlineStatus: 'online',
        });

        // Notify all project members
        projectRoomIds.forEach((projectId) => {
          updateUserStatusInRoom(projectId, user._id, 'online');
        });

        socket.on('disconnect', async () => {
          console.log('User disconnected:', user._id);

          await User.findByIdAndUpdate(user._id, {
            onlineStatus: 'offline',
          });

          projectRoomIds.forEach((projectId) => {
            updateUserStatusInRoom(projectId, user._id, 'offline');
          });
        });
      } catch (error) {
        console.error('Socket connection error:', error);
        socket.disconnect();
      }
    });
  } catch (error) {
    console.error('Socket.IO setup failed:', error);
  }
}

async function updateUserStatusInRoom(
  projectId: ObjectIdLike,
  userId: ObjectIdLike,
  status: 'online' | 'offline'
): Promise<void> {
  try {
    if (!io) return;

    io.to(projectId.toString()).emit('userStatusChanged', {
      success: true,
      userId,
      status,
    });
  } catch (error) {
    console.error('Error updating user status:', error);
  }
}
