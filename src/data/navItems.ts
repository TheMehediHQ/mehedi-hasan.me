export interface NavItem {
  id: string;
  label: string;
  path: string;
  href?: string;
}

export const navItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
  },
  {
    id: "projects",
    label: "Projects",
    path: "#projects",
  },
  {
    id: "blog",
    label: "Blog",
    path: "/blog",
  },
  {
    id: "media",
    label: "Media",
    path: "/media",
  },
  {
    id: "quotes",
    label: "Quotes",
    path: "/quotes",
  },
  {
    id: "certificates",
    label: "Certificates",
    path: "/certificates",
  },
];

export const sectionIds = navItems
  .filter((item) => !item.href && item.path.startsWith("#"))
  .map((item) => item.id);
