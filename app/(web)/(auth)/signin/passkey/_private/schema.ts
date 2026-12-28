import { ZodEmailSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signinEmailPasskeyOptionsSchema = z.object({
  extraUserEmail: ZodEmailSchema,
});

export type SigninEmailPasskeyOptionsSchemaType = z.infer<
  typeof signinEmailPasskeyOptionsSchema
>;

export const signinEmailPasskeyVerifySchema = z.object({
  extraUserEmail: ZodEmailSchema,
  extraAuthenticationResponseJSON: z.looseObject({}),
});

// export type SigninEmailPasskeyVerifySchemaType = z.infer<
//   typeof signinEmailPasskeyVerifySchema
// >;
