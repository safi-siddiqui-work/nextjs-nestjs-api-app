import { ConfidentialClientApplication } from "@azure/msal-node";
import { EnvServer } from "../envs/env-server";

export const microsoftOauthClient = new ConfidentialClientApplication({
  auth: {
    clientId: EnvServer?.MICROSOFT_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${EnvServer?.MICROSOFT_TENANT_ID}`,
    clientSecret: EnvServer?.MICROSOFT_CLIENT_SECRET,
  },
});
export const microsoftOauthScopes = ["user.read", "openid", "profile", "email"];
