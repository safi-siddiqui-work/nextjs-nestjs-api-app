"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import { signupEmailPasskeyCreateUserSchema } from "./schema";

export const signupEmailPasskeyCreateUserAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = signupEmailPasskeyCreateUserSchema?.parse({
      name: formData?.get("name"),
      username: formData?.get("username"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.emailPasskeyRegistration?.createUser,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    const sessionRes = await setSessionCookie({
      session: {
        ...fetchRes?.data?.session,
        scope: "SIGNUP_EMAIL_PASSKEY_CREATE_PASSKEY",
      },
    });
    if (!sessionRes?.success) {
      ThrowError(sessionRes);
    }

    return ResponseDto(fetchRes);
  });
