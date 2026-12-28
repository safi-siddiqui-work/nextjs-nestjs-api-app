"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import {
  signinEmailPasskeyOptionsSchema,
  signinEmailPasskeyVerifySchema,
} from "./schema";

export const signinEmailPasskeyGenerateAuthenticateOptionsAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = signinEmailPasskeyOptionsSchema?.parse({
      extraUserEmail: formData?.get("extraUserEmail"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.emailPasskeyLogin?.generateAuthenticateOptions,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    return ResponseDto(fetchRes);
  });

export const signinEmailPasskeyVerifyAuthenticateOptionsAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = signinEmailPasskeyVerifySchema?.parse({
      extraUserEmail: formData?.get("extraUserEmail"),
      extraAuthenticationResponseJSON: JSON.parse(
        formData?.get("extraAuthenticationResponseJSON") as string,
      ),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.emailPasskeyLogin?.verifyAuthenticateOptions,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    const sessionRes = await setSessionCookie({
      session: {
        ...fetchRes?.data?.session,
        scope: "LOGIN",
      },
    });
    if (!sessionRes?.success) {
      ThrowError(sessionRes);
    }

    return ResponseDto(fetchRes);
  });
