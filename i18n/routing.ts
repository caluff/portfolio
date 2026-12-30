import {defineRouting} from "next-intl/routing";

export const localeCookieName = "NEXT_LOCALE";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeCookie: {name: localeCookieName},
});

export type AppLocale = (typeof routing.locales)[number];
