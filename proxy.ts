import { NextRequest, NextResponse } from "next/server";
import { RateLimiterMemory } from "rate-limiter-flexible";
import { WebRoutes } from "./lib/constants/routes/web-routes";
import { getSessionCookie } from "./lib/cookies/session";

const ignorePaths = [
  "/_next",
  "/images",
  "/.well-known",
  "/favicon.ico",
  "sitemap.xml",
  "robots.txt",
];

const rateLimiter = new RateLimiterMemory({
  points: 100,
  duration: 60,
});

const exactGuestPaths = [
  WebRoutes?.auth?.signup?.home,
  WebRoutes?.auth?.signup?.email?.home,

  WebRoutes?.auth?.signup?.passkey?.home,

  WebRoutes?.auth?.signin?.home,
  WebRoutes?.auth?.signin?.email,
  WebRoutes?.auth?.signin?.passwordless?.home,
  WebRoutes?.auth?.signin?.passkey,

  WebRoutes?.auth?.forgotPassword?.home,
];

const exactUserPaths = [
  WebRoutes?.auth?.signup?.email?.verify,
  WebRoutes?.auth?.signup?.email?.create,

  WebRoutes?.auth?.signup?.passkey?.verify,
  WebRoutes?.auth?.signup?.passkey?.createUser,
  WebRoutes?.auth?.signup?.passkey?.createPasskey,

  WebRoutes?.auth?.signin?.passwordless?.verify,

  WebRoutes?.auth?.socialOauth,

  WebRoutes?.auth?.forgotPassword?.verify,
  WebRoutes?.auth?.forgotPassword?.update,
];

// const startsWithGuestPaths = [WebRoutes?.auth?.signup?.home];

export async function proxy(request: NextRequest) {
  const { pathname } = request?.nextUrl;

  if (ignorePaths.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  try {
    await rateLimiter.consume(pathname, 1);
  } catch (_e: unknown) {
    return NextResponse.json({ limit: "Too many reqeusts" });
  }

  const sessionRes = await getSessionCookie();
  const sessionData = sessionRes?.data?.session;
  const sessionScope = sessionData?.scope;

  // return NextResponse.next();

  if (sessionData) {
    //
    if (
      pathname == WebRoutes?.auth?.signup?.email?.verify &&
      sessionScope != "SIGNUP_EMAIL_VERIFY"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signup?.email?.verify &&
      sessionScope == "SIGNUP_EMAIL_VERIFY"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signup?.email?.verify, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.signup?.email?.create &&
      sessionScope != "SIGNUP_EMAIL_CREATE"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signup?.email?.create &&
      sessionScope == "SIGNUP_EMAIL_CREATE"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signup?.email?.create, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.signup?.passkey?.verify &&
      sessionScope != "SIGNUP_EMAIL_PASSKEY_VERIFY"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signup?.passkey?.verify &&
      sessionScope == "SIGNUP_EMAIL_PASSKEY_VERIFY"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signup?.passkey?.verify, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.signup?.passkey?.createUser &&
      sessionScope != "SIGNUP_EMAIL_PASSKEY_CREATE_USER"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signup?.passkey?.createUser &&
      sessionScope == "SIGNUP_EMAIL_PASSKEY_CREATE_USER"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signup?.passkey?.createUser, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.signup?.passkey?.createPasskey &&
      sessionScope != "SIGNUP_EMAIL_PASSKEY_CREATE_PASSKEY"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signup?.passkey?.createPasskey &&
      sessionScope == "SIGNUP_EMAIL_PASSKEY_CREATE_PASSKEY"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signup?.passkey?.createPasskey, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.signin?.passwordless?.verify &&
      sessionScope != "SIGNIN_EMAIL_PASSWORDLESS_VERIFY"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.signin?.passwordless?.verify &&
      sessionScope == "SIGNIN_EMAIL_PASSWORDLESS_VERIFY"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.signin?.passwordless?.verify, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.forgotPassword?.verify &&
      sessionScope != "FORGOT_PASSWORD_EMAIL_VERIFY"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.forgotPassword?.verify &&
      sessionScope == "FORGOT_PASSWORD_EMAIL_VERIFY"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.forgotPassword?.verify, request.url),
      );
    }
    //
    else if (
      pathname == WebRoutes?.auth?.forgotPassword?.update &&
      sessionScope != "FORGOT_PASSWORD_EMAIL_UPDATE"
    ) {
      return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
    } else if (
      pathname != WebRoutes?.auth?.forgotPassword?.update &&
      sessionScope == "FORGOT_PASSWORD_EMAIL_UPDATE"
    ) {
      return NextResponse.redirect(
        new URL(WebRoutes?.auth?.forgotPassword?.update, request.url),
      );
    }
    //
  }

  // if user is on guest routes
  if (exactGuestPaths?.some((path) => pathname == path) && sessionData) {
    return NextResponse.redirect(new URL(WebRoutes?.home, request.url));
  }

  // if guest is on user routes
  if (exactUserPaths?.some((path) => pathname == path) && !sessionData) {
    return NextResponse.redirect(
      new URL(WebRoutes?.auth?.signin?.home, request.url),
    );
  }

  // if (startsWithGuestPaths?.some((path) => pathname?.startsWith(path))) {
  // }

  return NextResponse.next();
  //   return NextResponse.redirect(new URL('/home', request.url))
}
