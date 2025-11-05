import Express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { config } from './config/config.js';
import loggerMiddleware from './middlewares/logger.js';
import errorHandler from './middlewares/errorHandler.js';
import authRouter from '../src/routers/authRouter.js';
import taskRouter from './routers/tasksRouter.js';
import projectRouter from './routers/projectRouter.js';

connectDB();

const app = Express();
const port = config.PORT;

app.use(cors());
app.use(Express.json());
app.use(loggerMiddleware);

app.get('/', (req, res) => {
  res.json({ status: 'running' });
});

app.use('/auth', authRouter);
app.use('/tasks', taskRouter);
app.use('/project', projectRouter);

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
  });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
