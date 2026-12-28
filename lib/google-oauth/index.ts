import { OAuth2Client } from "google-auth-library";
import { EnvServer } from "../envs/env-server";

export const googleOauthClient = new OAuth2Client({
  clientId: EnvServer?.GOOGLE_CLIENT_ID,
  clientSecret: EnvServer?.GOOGLE_CLIENT_SECRET,
  redirectUri: EnvServer?.GOOGLE_CLIENT_CALLBACK,
});
