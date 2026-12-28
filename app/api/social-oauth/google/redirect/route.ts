import { googleOauthClient } from "@/lib/google-oauth";
import { NextResponse } from "next/server";

export async function GET() {
  const authorizeUrl = googleOauthClient?.generateAuthUrl({
    access_type: "offline",
    scope: ["openid", "email", "profile"],
    // scope: ["https://www.googleapis.com/auth/userinfo.profile", "https://www.googleapis.com/auth/userinfo.profile"],
    prompt: "consent",
  });

  return NextResponse.redirect(authorizeUrl);
}
