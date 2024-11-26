/**
 * Navigation item interface
 */
export interface NavItem {
  href: string;
  label: string;
}

/**
 * List of navigation items
 */
export const navigationItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/statistics", label: "Statistics" },
  { href: "/achievements", label: "Achievements" },
  { href: "/about", label: "About" },
];
