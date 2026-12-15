
import { z } from "zod";

export const signupSchema = z.object({
  body: z.object({
    username: z.string().trim().min(3).max(30),
    email: z.string().trim().email().max(254),
    password: z.string().min(8).max(72)
  })
});

export const signinSchema = z.object({
  body: z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(72)
  })
});
