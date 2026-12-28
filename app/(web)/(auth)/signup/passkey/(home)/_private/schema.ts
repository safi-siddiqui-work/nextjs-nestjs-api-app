import { ZodEmailSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailPasskeySchema = z.object({
  email: ZodEmailSchema,
});

export type SignupEmailPasskeySchemaType = z.infer<
  typeof signupEmailPasskeySchema
>;
