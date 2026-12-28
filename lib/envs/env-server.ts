import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const EnvServer = createEnv({
  server: {
    REACT_EDITOR: z.optional(z.string()),
    API_URL: z.string(),
    SESSION_SECRET: z.string(),

    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    GOOGLE_CLIENT_CALLBACK: z.string(),

    MICROSOFT_TENANT_ID: z.string(),
    MICROSOFT_CLIENT_ID: z.string(),
    MICROSOFT_CLIENT_SECRET: z.string(),
    MICROSOFT_CLIENT_CALLBACK: z.string(),
  },
  runtimeEnv: {
    REACT_EDITOR: process.env.REACT_EDITOR,
    API_URL: process.env.API_URL,
    SESSION_SECRET: process.env.SESSION_SECRET,

    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CLIENT_CALLBACK: process.env.GOOGLE_CLIENT_CALLBACK,

    MICROSOFT_TENANT_ID: process.env.MICROSOFT_TENANT_ID,
    MICROSOFT_CLIENT_ID: process.env.MICROSOFT_CLIENT_ID,
    MICROSOFT_CLIENT_SECRET: process.env.MICROSOFT_CLIENT_SECRET,
    MICROSOFT_CLIENT_CALLBACK: process.env.MICROSOFT_CLIENT_CALLBACK,
  },
});
