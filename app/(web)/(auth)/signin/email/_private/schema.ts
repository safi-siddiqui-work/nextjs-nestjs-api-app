import { ZodPasswordSchema, ZodStringSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signinEmailPasswordSchema = z.object({
  email: ZodStringSchema,
  password: ZodPasswordSchema,
});

export type SigninEmailPasswordSchemaType = z.infer<
  typeof signinEmailPasswordSchema
>;
