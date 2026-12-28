import { ZodCodeSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailVerifySchema = z.object({
  code: ZodCodeSchema,
});

export type SignupEmailVerifySchemaType = z.infer<
  typeof signupEmailVerifySchema
>;
