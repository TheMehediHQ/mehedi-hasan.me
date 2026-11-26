export interface NavDropdownItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
  href?: string;
}

export interface NavItem {
  id: string;
  label: string;
  path?: string;
  icon?: string;
  href?: string;
  children?: NavDropdownItem[];
}

export const navItems: NavItem[] = [
  {
    id: "projects",
    label: "Projects",
    path: "#projects",
    icon: "FolderOpen",
  },
  {
    id: "blog",
    label: "Blog",
    path: "/blog",
    icon: "BookOpen",
  },
  {
    id: "explore",
    label: "Explore",
    children: [
      {
        id: "certificates",
        label: "Certificates",
        path: "/certificates",
        icon: "Award",
      },
      {
        id: "quotes",
        label: "Quotes",
        path: "/quotes",
        icon: "Quote",
      },
      {
        id: "media",
        label: "Media",
        path: "/media",
        icon: "Film",
      },
    ],
  },
];

export const sectionIds = navItems
  .filter((item) => !item.href && item.path)
  .map((item) => item.id);