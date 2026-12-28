"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ThrowError } from "@/lib/zod";
import { signupEmailCreateSchema } from "./schema";

export const signupEmailCreateAction = async (
  formData?: FormData,
): ResponseActionReturnType =>
  ResponseAction(async () => {
    const obj = signupEmailCreateSchema?.parse({
      name: formData?.get("name"),
      password: formData?.get("password"),
      username: formData?.get("username"),
    });

    const fetchRes = await fetchAction({
      url: ApiRoutes?.auth?.emailRegistration?.createUser,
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
