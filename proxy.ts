import {NextResponse, type NextRequest} from "next/server";
import createMiddleware from "next-intl/middleware";

import {routing} from "@/i18n/routing";

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = handleLocale(request);

  // Let next.config route the homepage internally. An absolute rewrite can
  // re-enter this proxy when Next.js normalizes 127.0.0.1 to localhost.
  if (request.nextUrl.pathname === "/" && response.ok) {
    response.headers.delete("x-middleware-rewrite");
    return NextResponse.next({headers: response.headers});
  }

  return response;
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
