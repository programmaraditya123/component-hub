import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { logRequest, rateLimitPlaceholder } from "@/middlewares/request.middleware";

const privateApiPrefixes = [
  "/api/user",
  "/api/component/create",
  "/api/component/update",
  "/api/component/delete",
  "/api/components/create",
  "/api/components/preview",
  "/api/components/publish",
  "/api/components/user",
  "/api/components/",
];

const adminPrefixes = ["/admin", "/api/admin"];
const protectedPagePrefixes = ["/dashboard", "/upload", "/settings", "/profile/edit"];

export default async function middleware(request: NextRequest) {
  logRequest(request);
  rateLimitPlaceholder();

  const { pathname } = request.nextUrl;
  const isPrivateApi = privateApiPrefixes.some((prefix) => pathname.startsWith(prefix));
  const isAdminRoute = adminPrefixes.some((prefix) => pathname.startsWith(prefix));
  const isProtectedPage = protectedPagePrefixes.some((prefix) => pathname.startsWith(prefix));
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  const userId = typeof token?.id === "string" ? token.id : undefined;
  const role = token?.role;

  if ((isPrivateApi || isAdminRoute) && !userId) {
    return NextResponse.json(
      { success: false, message: "Authentication required." },
      { status: 401 },
    );
  }

  if (isProtectedPage && !userId) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminRoute && role !== "admin") {
    return NextResponse.json(
      { success: false, message: "Admin access required." },
      { status: 403 },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/admin/:path*", "/dashboard/:path*", "/upload/:path*", "/settings/:path*", "/profile/edit/:path*"],
};
