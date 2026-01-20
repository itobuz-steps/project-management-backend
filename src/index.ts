import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { config } from './config/config.ts';
import loggerMiddleware from './middlewares/logger.ts';
import errorHandler from './middlewares/errorHandler.ts';
import authRouter from './routers/authRouter.ts';
import taskRouter from './routers/tasksRouter.ts';
import projectRouter from './routers/projectRouter.ts';
import sprintRouter from './routers/sprintRouter.ts';
import isAuthenticated from './middlewares/isAuthenticated.ts';
import commentsRouter from './routers/commentRouter.ts';
import inviteRouter from './routers/inviteRouter.ts';
import { createServer } from 'node:http';
import { setupSocketIo } from './services/notificationService.js';
import notificationRouter from './routers/notificationRouter.ts';
import { notificationSchedular } from './utils/cronJobSetup.js';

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
