import { ZodEmailSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const forgotPasswordEmailSchema = z.object({
  email: ZodEmailSchema,
});

export type ForgotPasswordEmailSchemaType = z.infer<
  typeof forgotPasswordEmailSchema
>;
