import { EnvServer } from "@/lib/envs/env-server";
import {
  microsoftOauthClient,
  microsoftOauthScopes,
} from "@/lib/microsoft-oauth";
import { NextResponse } from "next/server";

export async function GET() {
  const authorizeUrl = await microsoftOauthClient?.getAuthCodeUrl({
    redirectUri: EnvServer?.MICROSOFT_CLIENT_CALLBACK,
    scopes: microsoftOauthScopes,
  });

  return NextResponse.redirect(authorizeUrl);
}
