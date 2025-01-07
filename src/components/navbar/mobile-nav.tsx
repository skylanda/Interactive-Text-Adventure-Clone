import { Menu } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { navigationItems } from "./nav-items";
import { ThemeToggle } from "@/lib/theme/theme-toggle";
import { LogoutButton } from "@/components/auth/LogoutButton";

/**
 * Mobile navigation component
 * Shows the navigation items in a side sheet, when the menu icon is clicked
 * @returns the mobile navigation
 */
export function MobileNav() {
  return (
    <div data-testid="mobile-nav" className="flex items-center gap-4 md:hidden">
      <ThemeToggle />
      <Sheet>
        {/* Sheet trigger */}
        <SheetTrigger asChild>
          <button
            data-testid="mobile-nav-trigger"
            className="hover:text-gray-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </SheetTrigger>

        {/* Sheet content */}
        <SheetContent
          side="right"
          className="w-[300px] dark:border-gray-700 dark:bg-gray-800 sm:w-[400px]"
          data-testid="mobile-nav-content"
        >
          <nav className="mt-6 flex flex-col space-y-4">
            {navigationItems.map((item) => (
              <SheetClose key={item.href} asChild>
                <Link
                  href={item.href}
                  className="text-lg hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-400"
                  data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
            <div className="pt-4">
              <SheetClose asChild>
                <LogoutButton />
              </SheetClose>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
