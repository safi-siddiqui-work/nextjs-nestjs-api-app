"use server";

import { ApiRoutes } from "@/lib/constants/routes/api-routes";
import { setSessionCookie } from "@/lib/cookies/session";
import { ResponseDto } from "@/lib/dto";
import { fetchAction } from "@/lib/fetch";
import { ResponseAction, ResponseActionReturnType } from "@/lib/response";
import { ResponseBodyDataType } from "@/lib/response/types";
import { ThrowError } from "@/lib/zod";

export const signupEmailPasskeyCreatePasskeyGenerateRegisterOptionsAction =
  async (): ResponseActionReturnType =>
    ResponseAction(async () => {
      const fetchRes = await fetchAction({
        url: ApiRoutes?.auth?.emailPasskeyRegistration?.createPasskey
          ?.generateRegisterOptions,
        method: "POST",
      });
      if (!fetchRes?.success) {
        ThrowError(fetchRes);
      }

      return ResponseDto(fetchRes);
    });

export const signupEmailPasskeyCreatePasskeyVerifyRegisterOptionsAction =
  async (formData?: FormData): ResponseActionReturnType =>
    ResponseAction(async () => {
      const extraRegistrationResponse = formData?.get(
        "extraRegistrationResponse",
      ) as string;
      if (!extraRegistrationResponse) {
        throw new Error("passkey options are requried");
      }

      const fetchRes = await fetchAction({
        url: ApiRoutes?.auth?.emailPasskeyRegistration?.createPasskey
          ?.verifyRegisterOptions,
        method: "POST",
        jsonBody: {
          extraRegistrationResponse: JSON.parse(extraRegistrationResponse),
        } satisfies ResponseBodyDataType["passkey"],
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
