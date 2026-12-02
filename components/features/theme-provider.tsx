"use client";

import { useEffect } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Ink-bleed reveal on the existing theme toggle (client only; the module guards against double binding).
  useEffect(() => {
    import("@/lib/ink-transition").then(({ initInkTransition }) =>
      initInkTransition({ toggleSelector: 'button[aria-label="Toggle colour theme"]' }),
    );
  }, []);

  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
