import { z } from "zod";

export type LoginField = "email" | "password";

export type LoginState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<Record<LoginField, string>>;
};

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter the email address for your admin account.")),
  password: z.string().min(1, "Enter your password."),
});
