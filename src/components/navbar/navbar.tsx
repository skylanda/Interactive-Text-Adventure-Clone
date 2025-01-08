"use client";

import { Logo } from "./logo";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/**
 * Navigation bar component
 * @returns the navigation bar
 */
export default function NavBar() {
  return (
    <nav
      data-testid="navbar"
      className="fixed z-50 w-full bg-gray-100 shadow-sm dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <DesktopNav />
            <MobileNav />
          </div>
        </div>
      </div>
    </nav>
  );
}
