"use client";

import {ThemeProvider as NextThemesProvider, useTheme} from "next-themes";
import {useLayoutEffect, type ComponentProps} from "react";

import {useHydrated} from "@/hooks/use-hydrated";

function SyncTheme({storageKey, defaultTheme}: {storageKey: string; defaultTheme: string}) {
  const {theme, setTheme} = useTheme();

  // React reactivates cached locale layouts with their previous provider state.
  useLayoutEffect(() => {
    let savedTheme;
    try {
      savedTheme = localStorage.getItem(storageKey) || defaultTheme;
    } catch {
      return;
    }
    if (savedTheme !== theme) setTheme(savedTheme);
  }, [defaultTheme, setTheme, storageKey, theme]);

  return null;
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  scriptProps,
  storageKey = "theme",
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  const hydrated = useHydrated();

  // Only the initial HTML needs the pre-paint script. On locale changes
  // next-themes applies the theme through its effects.
  return (
    <NextThemesProvider
      {...props}
      defaultTheme={defaultTheme}
      storageKey={storageKey}
      scriptProps={hydrated ? {...scriptProps, type: "text/plain"} : scriptProps}
    >
      <SyncTheme storageKey={storageKey} defaultTheme={defaultTheme}/>
      {children}
    </NextThemesProvider>
  );
}
