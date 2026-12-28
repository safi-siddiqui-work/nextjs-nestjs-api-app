import { ZodStringSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailPasskeyCreateUserSchema = z.object({
  name: ZodStringSchema,
  username: ZodStringSchema,
});

export type SignupEmailPasskeyCreateUserSchemaType = z.infer<
  typeof signupEmailPasskeyCreateUserSchema
>;
