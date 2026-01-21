import { Types } from 'mongoose';
import Comments from '../models/Comments.ts';
import type { IComments } from '../models/Comments.ts';
import Project from '../models/Project.ts';
import Tasks from '../models/Tasks.ts';

type ObjectIdLike = string | Types.ObjectId;

export default class CommentsService {
  async getCommentsByTasksId(
    userId: ObjectIdLike,
    taskId: ObjectIdLike
  ): Promise<IComments[]> {
    const task = await Tasks.findById(taskId);
    if (!task) {
      throw new Error('Task id not found');
    }

    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Comments.find({ taskId }).populate('author', 'name profileImage');
  }

  async updateComments(
    userId: ObjectIdLike,
    commentId: ObjectIdLike,
    commentUpdate: Partial<IComments>
  ): Promise<IComments | null> {
    const comment = await Comments.findById(commentId).populate('taskId');
    if (!comment) {
      throw new Error('Comment not found');
    }

    const project = await Project.findOne({
      _id: comment.taskId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Comments.findByIdAndUpdate(commentId, commentUpdate, { new: true });
  }

  async deleteComments(
    userId: ObjectIdLike,
    commentId: ObjectIdLike
  ): Promise<IComments | null> {
    const comment = await Comments.findById(commentId).populate('taskId');
    if (!comment) {
      throw new Error('Comment not found');
    }

    const project = await Project.findOne({
      _id: comment.taskId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Comments.findByIdAndDelete(commentId);
  }

  async createComments(
    userId: ObjectIdLike,
    commentData: {
      taskId: ObjectIdLike;
      message: string;
      attachment?: string | null;
    }
  ): Promise<IComments> {
    const task = await Tasks.findById(commentData.taskId);
    if (!task) {
      throw new Error('Task not found');
    }

    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const newComment = new Comments({
      ...commentData,
      author: userId,
    });

    await newComment.save();
    return newComment;
  }
}
