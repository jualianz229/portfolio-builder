import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { extractTenantFromHost } from "@/lib/utils/domain";

export function middleware(request: NextRequest) {
  const tenant = extractTenantFromHost(request.headers.get("host"));

  if (tenant && !request.nextUrl.pathname.startsWith("/s/")) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/s/${tenant}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
