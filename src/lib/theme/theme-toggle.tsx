"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Moon, Sun, Monitor } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * ThemeToggle Component
 * 
 * A dropdown menu component that allows users to switch between light, dark, and system color themes.
 * Uses next-themes for theme management and Lucide icons for visual representation.
 * 
 * Features:
 * - Supports light, dark, and system theme options
 * - Shows appropriate icon based on current theme
 * - Handles hydration by waiting for component to mount
 * - Accessible with proper ARIA labels
 */
export function ThemeToggle() {
  const { setTheme, theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true);
  }, []);

  /**
   * Determines which icon to display based on current theme
   * For system theme, shows icon based on system preference
   * @returns React.ReactNode | null
   */
  const getThemeIcon = () => {
    if (!mounted) return null;

    switch (theme) {
      case "light":
        return <Sun data-testid="sun-icon" className="h-8 w-8" fill="#111" />;
      case "dark":
        return <Moon data-testid="moon-icon" className="h-8 w-8" fill="#fff" />;
      case "system":
        return systemTheme === "dark" ? (
          <Moon data-testid="moon-icon" className="h-8 w-8" />
        ) : (
          <Sun data-testid="sun-icon" className="h-8 w-8" />
        );
      default:
        return <Monitor data-testid="monitor-icon" className="h-4 w-4" />;
    }
  };

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button>
          {getThemeIcon()}
          <span className="sr-only">Toggle theme</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" />
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <Monitor className="mr-2 h-4 w-4" />
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
