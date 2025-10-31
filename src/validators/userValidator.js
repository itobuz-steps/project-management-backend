import { object, string } from "yup";

const userSignupValidator = object({
  name: string().min(1).required(),
  email: string().email().required(),
  password: string().min(1).required(),
});

const userLoginValidator = object({
  name: string().min(1).required(),
  email: string().email().required(),
  password: string().min(1).required(),
});

export default { userSignupValidator, userLoginValidator };
