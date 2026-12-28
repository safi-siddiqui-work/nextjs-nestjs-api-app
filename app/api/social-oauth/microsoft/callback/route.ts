import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { EnvServer } from "@/lib/envs/env-server";
import { fetchAction } from "@/lib/fetch";
import {
  microsoftOauthClient,
  microsoftOauthScopes,
} from "@/lib/microsoft-oauth";
import { ResponseBodyDataType } from "@/lib/response/types";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  //   const iss = request?.nextUrl?.searchParams?.get("iss");
  const code = request?.nextUrl?.searchParams?.get("code");
  const error = request?.nextUrl?.searchParams?.get("error");

  try {
    if (error) {
      throw new Error(error);
    }

    const token = await microsoftOauthClient?.acquireTokenByCode({
      code: code ?? "",
      redirectUri: EnvServer?.MICROSOFT_CLIENT_CALLBACK,
      scopes: microsoftOauthScopes,
    });

    // const graphRes = await fetch("https://graph.microsoft.com/v1.0/me", {
    //   headers: {
    //     Authorization: `Bearer ${token?.accessToken}`,
    //   },
    // });
    // const graphData = await graphRes?.json()

    const user: ResponseBodyDataType["user"] & { microsoftId?: string | null } =
      {
        email: token?.account?.username,
        microsoftId: token?.account?.localAccountId,
        name: token?.account?.name,
        // picture: payload?.picture,
      };

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.socialOauth?.microsoftLogin,
      method: "POST",
      jsonBody: user,
    });
    if (!fetchRes?.success) {
      throw new Error("fetchRes error");
    }

    const sessionRes = await setSessionCookie({
      session: {
        ...fetchRes?.data?.session,
        scope: "LOGIN",
      },
    });
    if (!sessionRes?.success) {
      throw new Error("sessionRes error");
    }
  } catch (_: unknown) {
    return redirect(WebRoutes?.home);
  }

  return redirect(WebRoutes?.auth?.socialOauth);
}
