"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { getSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";

export const signinSocialOauthAction = async (): ResponseActionReturnType =>
  ResponseAction(async () => {
    const sessionRes = await getSessionCookie();
    if (!sessionRes?.success) {
      ThrowError(sessionRes);
    }

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.currentUser?.userDetatils,
      method: "GET",
    });
    if (!fetchRes?.success) {
      throw new Error("fetchRes error");
    }

    return ResponseDto(fetchRes);
  });
