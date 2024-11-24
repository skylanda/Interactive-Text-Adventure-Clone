import Link from "next/link";
import { navigationItems } from "./nav-items";

/**
 * Desktop navigation component
 * @returns the desktop navigation
 */
export function DesktopNav() {
  return (
    <div className="hidden items-center space-x-8 md:flex">
      {navigationItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-gray-600 hover:text-gray-900"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
