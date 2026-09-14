import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/todos") {
    const url = request.nextUrl.clone();
    url.pathname = "/tasks";
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  response.headers.set("x-taskflow-visited", "true");
  return response;
}

export const config = {
  matcher: ["/todos", "/tasks/:path*"],
};
