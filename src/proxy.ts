import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { auth } from "./lib/auth/auth";

export const proxy = async (request: NextRequest) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if(session == null) return NextResponse.redirect("http://localhost:3000/auth/login");
};

export const config = {
  matcher: "/app/:path*",
};
