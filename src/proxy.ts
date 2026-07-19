import { NextResponse, type NextRequest } from "next/server";

const sessionCookieName = "better-auth.session_token";

function hasSessionCookie(request: NextRequest) {
  const cookies = request.cookies.getAll();

  return cookies.some((cookie) => cookie.name === sessionCookieName);
}

export function proxy(request: NextRequest) {
  if (!hasSessionCookie(request)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|placeholder.svg|login).*)",
  ],
};
