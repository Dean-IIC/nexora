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

  // Dark by default for everyone (device setting ignored). The new storage key resets earlier saved light choices.
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="nexora-theme" disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
