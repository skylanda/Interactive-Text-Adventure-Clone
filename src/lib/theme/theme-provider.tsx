"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes/dist/types";

/**
 * ThemeProvider Component
 * 
 * A wrapper component that provides theme context to the application using next-themes.
 * This component should be used near the root of your application to enable theme functionality.
 * 
 * @param props - Standard ThemeProvider props from next-themes
 * @param props.children - Child components that will have access to theme context
 * @param props.attribute - The attribute to apply to the html element (default: "class")
 * @param props.defaultTheme - The default theme to use if none is set (default: "system")
 * @param props.enableSystem - Whether to enable system theme detection (default: true)
 * 
 * @example
 * ```tsx
 * <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
