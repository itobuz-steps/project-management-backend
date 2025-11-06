import Comments from '../models/Comments.js';

export default class CommentsService {
  async getCommentsByTasksId(tasksId) {
    const comments = await Comments.find(tasksId);

    return comments;
  }

  async updateComments(id, commentUpdate = {}) {
    const comments = await Comments.findById(id);

    for (const [key, value] of Object.entries(commentUpdate)) {
      comments[key] = value;
    }

    await comments.save();
    return comments;
  }

  async deleteComments(id) {
    const comments = await Comments.findByIdAndDelete(id);

    return comments;
  }

  async createComments(comments) {
    const newComments = new Comments(comments);

    await newComments.save();

    return newComments;
  }
}
