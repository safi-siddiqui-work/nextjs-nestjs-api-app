import { ZodCodeSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const forgotPasswordEmailVerifySchema = z.object({
  code: ZodCodeSchema,
});

export type ForgotPasswordEmailVerifySchemaType = z.infer<
  typeof forgotPasswordEmailVerifySchema
>;
