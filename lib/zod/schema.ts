import { z } from "zod";

export const ZodEmailSchema = z.email();
export const ZodCodeSchema = z.string().min(8).max(8);
export const ZodPasswordSchema = z.string().min(8).max(255);
export const ZodStringSchema = z.string().min(1).max(255);
// export const ZodTextSchema = z.string().min(1).max(10000);
