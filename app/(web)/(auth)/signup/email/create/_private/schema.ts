import { ZodPasswordSchema, ZodStringSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailCreateSchema = z.object({
  name: ZodStringSchema,
  username: ZodStringSchema,
  password: ZodPasswordSchema,
});

export type SignupEmailCreateSchemaType = z.infer<
  typeof signupEmailCreateSchema
>;
