import { Menu } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { navigationItems } from "./nav-items";

/**
 * Mobile navigation component
 * Shows the navigation items in a side sheet, when the menu icon is clicked
 * @returns the mobile navigation
 */
export function MobileNav() {
  return (
    <div className="flex items-center md:hidden">
      <Sheet>
        {/* Sheet trigger */}
        <SheetTrigger asChild>
          <button
            className="hover:text-gray-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </SheetTrigger>

        {/* Sheet content */}
        <SheetContent
          side="right"
          className="w-[300px] border-gray-700 bg-gray-800 sm:w-[400px]"
        >
          <nav className="mt-6 flex flex-col space-y-4">
            {navigationItems.map((item) => (
              <SheetClose key={item.href} asChild>
                <Link
                  href={item.href}
                  className="text-lg text-gray-300 hover:text-gray-400"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
