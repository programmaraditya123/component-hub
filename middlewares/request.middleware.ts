import type { NextRequest } from "next/server";

export function logRequest(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") {
    console.info(`${request.method} ${request.nextUrl.pathname}`);
  }
}

export function rateLimitPlaceholder() {
  return null;
}
