import { createEnv } from "@t3-oss/env-nextjs";
// import { z } from "zod";

export const EnvClient = createEnv({
  client: {
    // NEXT_PUBLIC_SUPABASE_URL: z.string(),
    // NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string(),
  },
  runtimeEnv: {
    // NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    // NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    //   process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    // OPEN_AI_API_KEY: process.env.OPEN_AI_API_KEY,
  },
});
