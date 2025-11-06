import * as yup from 'yup';

const sprintCreateValidator = yup.object({
  name: yup.string().min(1).trim().required(),
  tasks: yup.array().of(yup.string().trim()).default([]),
  dueDate: yup.date().required(),
  projectId: yup.string().trim().required(),
});

const sprintUpdateValidator = yup.object({
  name: yup.string().min(1).trim(),
  tasks: yup.array().of(yup.string().trim()),
  dueDate: yup.date().required(),
  isCompleted: yup.boolean(),
});

export { sprintCreateValidator, sprintUpdateValidator };
