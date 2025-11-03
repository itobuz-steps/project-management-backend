import * as yup from "yup";

export const ticketValidationSchema = yup.object().shape({
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .max(100, "Title must be under 100 characters"),

  description: yup
    .string()
    .trim()
    .max(1000, "Description too long"),

  type: yup
    .string()
    .oneOf(["bug", "feature", "task", "story"], "Invalid type")
    .required("Type is required"),

  key: yup.string().trim().required("Key is required"),

  status: yup
    .string()
    .oneOf(["todo", "in-progress", "done", "review"])
    .default("todo"),

  priority: yup
    .string()
    .oneOf(["low", "medium", "high", "critical"])
    .default("medium"),

  tags: yup.array().of(yup.string().trim()).default([]),
  blocks: yup.array().of(yup.string().trim()).default([]),
  blockedBy: yup.array().of(yup.string().trim()).default([]),
  relatesTo: yup.array().of(yup.string().trim()).default([]),

  dueDate: yup.date().nullable().typeError("Invalid date format"),

  reporter: yup.string().trim().required("Reporter is required"),

  assignee: yup.string().trim().nullable(),
});
