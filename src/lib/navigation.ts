export type NavLink = {
  href: string;
  label: string;
  description: string;
};

export const mainNavLinks: NavLink[] = [
  {
    href: "/",
    label: "Home",
    description: "Project overview and learning goals",
  },
  {
    href: "/products",
    label: "Products",
    description: "Browse static developer tools",
  },
  {
    href: "/docs",
    label: "Docs",
    description: "Read product documentation",
  },
  {
    href: "/compare",
    label: "Compare",
    description: "Compare static product data",
  },
  {
    href: "/saved",
    label: "Saved",
    description: "View browser-local saved products",
  },
  {
    href: "/pricing",
    label: "Pricing",
    description: "Compare static pricing plans",
  },
];
