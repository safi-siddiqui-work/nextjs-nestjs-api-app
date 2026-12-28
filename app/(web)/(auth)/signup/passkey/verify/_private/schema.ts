import { ZodCodeSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signupEmailPasskeyVerifySchema = z.object({
  code: ZodCodeSchema,
});

export type SignupEmailPasskeyVerifySchemaType = z.infer<
  typeof signupEmailPasskeyVerifySchema
>;
