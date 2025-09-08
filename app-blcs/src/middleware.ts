import createMiddleware from "next-intl/middleware";
import { locales } from "./config";

export default createMiddleware({
    locales,
    defaultLocale: 'en',
    localePrefix: 'as-needed' // This will only show locale in URL when it's not the defaulted
});

export const config = {
    matcher: [
        '/',

        '/(bn|en)/:path*',

        '/((?!api|_next|_vercel|.*\\..*).*)'
    ]
};