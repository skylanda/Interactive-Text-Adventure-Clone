import Link from "next/link";
import { navigationItems } from "./nav-items";
import { ThemeToggle } from "@/lib/theme/theme-toggle";
import { LogoutButton } from "@/components/auth/LogoutButton";

/**
 * Desktop navigation component
 * @returns the desktop navigation
 */
export function DesktopNav() {
  return (
    <div
      data-testid="desktop-nav"
      className="hidden items-center space-x-8 md:flex"
    >
      {navigationItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="hover:text-gray-500 dark:hover:text-gray-400"
          data-testid={`desktop-nav-link-${item.label.toLowerCase()}`}
        >
          {item.label}
        </Link>
      ))}
      <ThemeToggle />
      <LogoutButton />
    </div>
  );
}
