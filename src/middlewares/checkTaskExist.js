import Tasks from "../models/Tasks.js";

export default async function checkTaskExist(req, res, next) {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(400);
      throw new Error('ID must not be empty');
    }

    const result = await Tasks.findOne({ _id: id });

    if (!result) {
      res.status(404);
      throw new Error('Todo with provided ID not found');
    }

    next();
  } catch (error) {
    next(error);
  }
}