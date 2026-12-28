"use server";

import { getSessionCache } from "@/lib/cache/session";
import { ComponentProps } from "react";

export const AuthServerUser = async ({ children }: ComponentProps<"div">) => {
  const session = await getSessionCache();
  return session?.success ? children : undefined;
};

export const AuthServerGuest = async ({ children }: ComponentProps<"div">) => {
  const session = await getSessionCache();
  return session?.success ? undefined : children;
};
