import {
  Box,
  Github,
  Layers2,
  LayoutDashboard,
  LibraryBig,
  ShieldCheck,
  ShoppingCart,
  Star,
  User,
} from "lucide-react";
import { ReactNode } from "react";

export interface AdminItem {
  title: string;
  icon: ReactNode;
  link: string;
}

export const adminData: AdminItem[] = [
  {
    title: "Dashboard",
    icon: <LayoutDashboard className="h-5 w-5" />,
    link: "/admin/dashboard",
  },
  {
    title: "Products",
    icon: <Box className="h-5 w-5" />,
    link: "/admin/products",
  },
  {
    title: "Categories",
    icon: <Layers2 className="h-5 w-5" />,
    link: "/admin/categories",
  },
  {
    title: "Brands",
    icon: <Github className="h-5 w-5" />,
    link: "/admin/brands",
  },
  {
    title: "Orders",
    icon: <ShoppingCart className="h-5 w-5" />,
    link: "/admin/orders",
  },
  {
    title: "Customer",
    icon: <User className="h-5 w-5" />,
    link: "/admin/customer",
  },
  {
    title: "Reviews",
    icon: <Star className="h-5 w-5" />,
    link: "/admin/reviews",
  },
  {
    title: "Collections",
    icon: <LibraryBig className="h-5 w-5" />,
    link: "/admin/collections",
  },
   {
    title: "Admins",
    icon: <ShieldCheck className="h-5 w-5" /> ,
    link: "/admin/admins",
  }
];
