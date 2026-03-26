import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { extractTenantFromHost } from "@/lib/utils/domain";

const PROTECTED_PATHS = ["/dashboard", "/admin"];
const AUTH_PATHS = ["/login", "/register"];

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const tenant = extractTenantFromHost(request.headers.get("host"));
  const supabaseUrl =
    process.env.NEXT_PUBLIC_URL_SUPABASE_PUBLIK || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let isAuthenticated = false;

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    isAuthenticated = Boolean(user);
  }

  if (tenant && !request.nextUrl.pathname.startsWith("/s/")) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/s/${tenant}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  if (
    PROTECTED_PATHS.some((path) => request.nextUrl.pathname.startsWith(path)) &&
    !isAuthenticated
  ) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (AUTH_PATHS.includes(request.nextUrl.pathname) && isAuthenticated) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/dashboard";
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
