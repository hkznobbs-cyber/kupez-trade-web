import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Root
    "/",
    // Locale-prefixed routes
    "/(ru|zh|en)/:path*",
    // Unprefixed paths (e.g. /services) → redirect to default locale (/ru/services)
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
