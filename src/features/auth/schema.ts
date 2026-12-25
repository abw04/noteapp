import z from "zod";

export const SignupSchema = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(8).max(32)
})

export const LoginSchema = z.object({
    email: z.email(),
    password: z.string().min(8).max(32)
})