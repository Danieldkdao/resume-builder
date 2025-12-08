import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth/auth";

export const proxy = async (request: NextRequest) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  const url = request.nextUrl.clone();
  const pathname = url.pathname;
  if (pathname.includes("/auth")) {
    if (session)
      return NextResponse.redirect("http://localhost:3000/app");
  }
  if (pathname.includes("/app")) {
    if (session == null)
      return NextResponse.redirect("http://localhost:3000/auth/login");
  }
};

export const config = {
  matcher: ["/app/:path*", "/auth/:path*"],
};
