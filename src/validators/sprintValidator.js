import * as yup from 'yup';

const sprintCreateValidator = yup.object({
  // name: yup.string().min(1).trim().required(),
  tasks: yup.array().of(yup.string().trim()).default([]),
  dueDate: yup.date().required(),
  projectId: yup.string().trim().required(),
  storyPoint: yup.number().typeError('Story point must be a number'),
});

const sprintUpdateValidator = yup.object({
  // name: yup.string().min(1).trim(),
  tasks: yup.array().of(yup.string().trim()),
  dueDate: yup.date().required(),
  isCompleted: yup.boolean(),
  storyPoint: yup.number().typeError('Story point must be a number'),
});

export { sprintCreateValidator, sprintUpdateValidator };
