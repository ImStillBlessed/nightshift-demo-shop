import { NextResponse } from "next/server";

// The /admin pages are guarded here. On next@14.1.0 this guard can be skipped with a crafted
// x-middleware-subrequest header (CVE-2025-29927), which is why the night crew should update next.
export function middleware(request) {
  const session = request.cookies.get("session");
  if (!session) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
