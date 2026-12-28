"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { deleteSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import { forgotPasswordUpdateSchema } from "./schema";

export const forgotPasswordUpdateAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = forgotPasswordUpdateSchema?.parse({
      password: formData?.get("password"),
      confirmPassword: formData?.get("confirmPassword"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.forgotPassword?.updatePassword,
      method: "POST",
      jsonBody: obj,
    });
    if (!fetchRes?.success) {
      ThrowError(fetchRes);
    }

    await deleteSessionCookie();

    return ResponseDto(fetchRes);
  });
