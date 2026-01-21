import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import connectDB from './config/db';
import { config } from './config/config';
import loggerMiddleware from './middlewares/logger';
import errorHandler from './middlewares/errorHandler';
import authRouter from './routers/authRouter';
import taskRouter from './routers/tasksRouter';
import projectRouter from './routers/projectRouter';
import sprintRouter from './routers/sprintRouter';
import isAuthenticated from './middlewares/isAuthenticated';
import commentsRouter from './routers/commentRouter';
import inviteRouter from './routers/inviteRouter';
import { createServer } from 'node:http';
import { setupSocketIo } from './services/notificationService';
import notificationRouter from './routers/notificationRouter';
import { notificationSchedular } from './utils/cronJobSetup';

connectDB();

const app = express();
const port = config.PORT;
const server = createServer(app);

app.use('/uploads', express.static('uploads'));
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'running' });
});

app.use('/auth', authRouter);
app.use('/tasks', isAuthenticated, taskRouter);
app.use('/project', isAuthenticated, projectRouter);
app.use('/sprint', isAuthenticated, sprintRouter);
app.use('/comments', isAuthenticated, commentsRouter);
app.use('/invite', inviteRouter);
app.use('/notification', isAuthenticated, notificationRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route not found',
  });
});

app.use(errorHandler);

notificationSchedular();
setupSocketIo(server);

server.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
