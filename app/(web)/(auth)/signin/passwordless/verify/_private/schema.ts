import { ZodCodeSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signinEmailPasswordlessVerifySchema = z.object({
  code: ZodCodeSchema,
});

export type SigninEmailPasswordlessVerifySchemaType = z.infer<
  typeof signinEmailPasswordlessVerifySchema
>;
