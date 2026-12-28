import { ZodEmailSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailSchema = z.object({
  email: ZodEmailSchema,
});

export type SignupEmailSchemaType = z.infer<typeof signupEmailSchema>;
