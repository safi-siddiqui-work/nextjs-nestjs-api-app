"use server";

import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { EnvServer } from "../envs/env-server";
import { ResponseAction } from "../response";
import { ResponseBodyDataType } from "../response/types";

const secretKey = EnvServer?.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);
const algorithm = "HS256";

export const deleteSessionCookie = async () =>
  ResponseAction(async () => {
    (await cookies()).delete("session");

    return {
      success: true,
    };
  });

export const setSessionCookie = async (body?: ResponseBodyDataType) =>
  ResponseAction(async () => {
    const { expiresAt, extraAccessToken, scope } = body?.session ?? {};

    if (!expiresAt || !extraAccessToken || !scope) {
      throw new Error("Missing session data");
    }

    const extraExpiresAt = new Date(expiresAt);

    const encryptedValue = await new SignJWT({
      session: {
        extraAccessToken,
        expiresAt,
        scope,
      },
    } satisfies ResponseBodyDataType)
      .setProtectedHeader({ alg: algorithm })
      .setIssuedAt()
      .setExpirationTime(extraExpiresAt)
      // .setExpirationTime("5m")
      .sign(encodedKey);

    (await cookies()).set("session", encryptedValue, {
      httpOnly: true,
      secure: true,
      // maxAge: 60 * 60 * 24 * 7, // One week
      path: "/",
      expires: extraExpiresAt,
      sameSite: "lax",
    });

    return {
      success: true,
    };
  });

export const getSessionCookie = async () =>
  ResponseAction(async () => {
    const encrypted = (await cookies()).get("session")?.value;

    if (!encrypted) {
      throw new Error("Missing session value");
    }

    const { payload } = await jwtVerify<ResponseBodyDataType>(
      encrypted,
      encodedKey,
      {
        algorithms: [algorithm],
      },
    );

    // const extraExpiresAt = payload?.session?.expiresAt
    //   ? new Date(payload?.session?.expiresAt)
    //   : undefined;

    return {
      success: true,
      data: {
        session: {
          extraAccessToken: payload?.session?.extraAccessToken,
          expiresAt: payload?.session?.expiresAt,
          scope: payload?.session?.scope,
        },
      },
    };
  });
