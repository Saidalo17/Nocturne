// Адреса не меняются, а страница берётся на языке гостя: /menu -> /uz/menu.
// Язык задаётся переключателем (cookie) или параметром ?lang= из бота.
import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE } from "@/i18n";

export function proxy(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("lang");
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(requested)
    ? requested
    : isLocale(saved)
      ? saved
      : "ru";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname === "/" ? "" : url.pathname}`;
  const response = NextResponse.rewrite(url);
  if (isLocale(requested)) {
    response.cookies.set(LOCALE_COOKIE, requested, {
      path: "/",
      maxAge: 365 * 24 * 60 * 60,
    });
  }
  return response;
}

export const config = {
  matcher: ["/", "/menu", "/secret", "/tg", "/events/:id"],
};
