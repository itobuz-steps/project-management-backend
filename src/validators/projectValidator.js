import * as yup from "yup";

export const projectValidationSchema = yup.object().shape({
  type: yup
    .string()
    .oneOf(["kanban", "scrum", "bug-tracker"], "Invalid project type")
    .required("Type is required"),

  priority: yup.string().trim().default("medium"),

  members: yup
    .array()
    .of(yup.string().trim())
    .default([]),

  memberLead: yup
    .string()
    .trim()
    .required("Project lead is required"),

  lastKey: yup
    .number()
    .min(0, "Last key must be non-negative")
    .default(0),
});
