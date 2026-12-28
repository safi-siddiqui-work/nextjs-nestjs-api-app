import { ZodEmailSchema } from "@/lib/zod/schema";
import { z } from "zod";

export const signinEmailPasswordlessSchema = z.object({
  email: ZodEmailSchema,
});

export type SigninEmailPasswordlessSchemaType = z.infer<
  typeof signinEmailPasswordlessSchema
>;
