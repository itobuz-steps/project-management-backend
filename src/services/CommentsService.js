import Comments from '../models/Comments.js';

export default class CommentsService {
  async getCommentsByTasksId(taskId) {
    const comments = await Comments.find({ taskId: taskId }).populate(
      'author',
      'name'
    );
    console.log(comments);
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
