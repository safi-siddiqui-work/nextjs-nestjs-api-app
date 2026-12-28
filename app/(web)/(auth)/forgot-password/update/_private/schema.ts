import { ZodPasswordSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const forgotPasswordUpdateSchema = z
  .object({
    password: ZodPasswordSchema,
    confirmPassword: ZodPasswordSchema,
  })
  .superRefine((val, ctx) => {
    if (val?.password !== val?.confirmPassword) {
      ctx?.addIssue({
        code: "custom",
        message: "Passwords must match",
        path: ["password"],
      });
    }
  });

export type forgotPasswordUpdateSchemaType = z.infer<
  typeof forgotPasswordUpdateSchema
>;
