/* Main navigation — used by the header, mobile menu, footer and page transitions. */

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  // { label: "Contact", href: "/contact" },
];

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/** Word shown on the transition sheet while moving to a page. */
export const labelForPath = (pathname: string) =>
  pathname === "/" ? "SCAELIFY" : nav.find((item) => item.href !== "/" && isActivePath(pathname, item.href))?.label ?? "SCAELIFY";
