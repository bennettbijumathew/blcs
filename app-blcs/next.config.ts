import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  i18n: {
    locales: ['en', 'bn'], 
    defaultLocale: 'en',
    localeDetection: false, //disable auto-detection to simplify testing
  },
};
// fixed routing through pain and suffering
export default withNextIntl(nextConfig);
//const nextConfig: NextConfig = {
 // output: "standalone"
  ///* config options here */
//};

//export default nextConfig;
