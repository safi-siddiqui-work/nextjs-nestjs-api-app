"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import { signupEmailPasskeyVerifySchema } from "./schema";

export const signupEmailPasskeyVerifyAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = signupEmailPasskeyVerifySchema?.parse({
      code: formData?.get("code"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.emailPasskeyRegistration?.verifyOtp,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    const sessionRes = await setSessionCookie({
      session: {
        ...fetchRes?.data?.session,
        scope: "SIGNUP_EMAIL_PASSKEY_CREATE_USER",
      },
    });
    if (!sessionRes?.success) {
      ThrowError(sessionRes);
    }

    return ResponseDto(fetchRes);
  });
