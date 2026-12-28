"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import { forgotPasswordEmailSchema } from "./schema";

export const forgotPasswordEmailAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = forgotPasswordEmailSchema?.parse({
      email: formData?.get("email"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.forgotPassword?.requestOtp,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    const sessionRes = await setSessionCookie({
      session: {
        ...fetchRes?.data?.session,
        scope: "FORGOT_PASSWORD_EMAIL_VERIFY",
      },
    });
    if (!sessionRes?.success) {
      ThrowError(sessionRes);
    }

    return ResponseDto(fetchRes);
  });
