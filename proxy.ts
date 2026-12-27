import { NextResponse, type NextRequest } from "next/server";

/**
 * Passes the requested path to server components, so a signed-out visitor can
 * return to it. Permissions are checked in lib/request.ts, not here.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.searchParams.delete("_rsc");
  const headers = new Headers(request.headers);
  headers.set("x-request-path", url.pathname + url.search);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/projects/:path*"] };
