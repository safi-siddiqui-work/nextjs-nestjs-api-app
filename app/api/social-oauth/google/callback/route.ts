import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { EnvServer } from "@/lib/envs/env-server";
import { fetchAction } from "@/lib/fetch";
import { googleOauthClient } from "@/lib/google-oauth";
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

    const token = await googleOauthClient?.getToken(code ?? "");
    const ticket = await googleOauthClient?.verifyIdToken({
      idToken: token?.tokens?.id_token ?? "",
      audience: EnvServer?.GOOGLE_CLIENT_ID,
    });

    const payload = ticket?.getPayload();

    if (!payload?.email_verified) {
      throw new Error("Email not verified");
    }

    const user: ResponseBodyDataType["user"] & { googleId?: string | null } = {
      email: payload?.email,
      googleId: payload?.sub,
      name: `${payload?.name ? payload?.name : (payload?.given_name ?? payload?.family_name)}`,
      picture: payload?.picture,
    };

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.socialOauth?.googleLogin,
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
