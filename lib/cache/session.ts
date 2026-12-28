import { cache } from "react";
import { getSessionCookie } from "../cookies/session";

export const getSessionCache = cache(() => getSessionCookie());
