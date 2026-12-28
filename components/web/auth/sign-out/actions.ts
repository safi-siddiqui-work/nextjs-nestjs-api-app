"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { deleteSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";

export const signoutAction = async (): ResponseActionReturnType =>
  ResponseAction(async () => {
    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.logout,
      method: "POST",
    });
    // if (!fetchRes?.success) {
    //   ThrowError(fetchRes);
    // }

    const sessionResB = await deleteSessionCookie();
    if (!sessionResB?.success) {
      ThrowError(sessionResB);
    }

    return ResponseDto(fetchRes);
  });
