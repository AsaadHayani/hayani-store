"use client";

import { useEffect, useState } from "react";
import {
  Home,
  BadgePlus,
  LogOut,
  Store,
  ReceiptText,
  ChartColumnStacked,
  SquarePlus,
  Users,
  UserPlus,
  ListOrdered,
  CalendarPlus,
  SquareChevronLeft,
  SquareChevronRight,
} from "lucide-react";
import { NavDash, Footer, COOKIES, Link } from "@/app/exports";
import { usePathname } from "next/navigation";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    {
      name: "Store details",
      href: "/dashboard",
      icon: ReceiptText,
    },
    { name: "All Products", href: "/dashboard/products", icon: Store },
    {
      name: "Add Product",
      href: "/dashboard/add-product",
      icon: BadgePlus,
    },
    {
      name: "All Categories",
      href: "/dashboard/categories",
      icon: ChartColumnStacked,
    },
    {
      name: "Add Category",
      href: "/dashboard/add-category",
      icon: SquarePlus,
    },
    { name: "All Users", href: "/dashboard/users", icon: Users },
    { name: "Add User", href: "/dashboard/add-user", icon: UserPlus },
    { name: "My Orders", href: "/dashboard/orders", icon: ListOrdered },
    { name: "Add My Order", href: "/dashboard/add-order", icon: CalendarPlus },
  ];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      setOpen(mediaQuery.matches);
    };

    handleResize();

    mediaQuery.addEventListener("change", handleResize);

    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  return (
    <>
      <div className="flex">
        <aside
          className={`h-screen bg-gradient border-r border-white border-dashed transition-all duration-300 flex flex-col ${
            open ? "w-56" : "w-16"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white border-dashed">
            {open && (
              <h1 className="text-xl font-bold text-white">Dashboard</h1>
            )}
            <button onClick={() => setOpen(!open)}>
              {open ? (
                <SquareChevronLeft className="text-white cursor-pointer" />
              ) : (
                <SquareChevronRight className="text-white cursor-pointer" />
              )}
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 p-3 rounded-lg text-white transition-all
                ${active ? "bg-purple-800 shadow-md" : "hover:bg-purple-700"}
              `}
                >
                  <Icon size={20} />
                  {open && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-white border-dashed">
            <button
              className="p-2 flex items-center gap-3 w-full text-left text-white hover:bg-purple-800 cursor-pointer rounded-lg"
              onClick={() => {
                COOKIES.remove("Bearer");
                window.location.href = "/login";
              }}
            >
              <LogOut />
              {open && <span>Logout</span>}
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col h-screen bg-white dark:bg-slate-900">
          <NavDash />
          <div className="flex-1 overflow-auto p-4">
            <div className="min-h-[calc(100vh-250px)] flex items-center justify-center flex-col">
              {children}
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
};

export default Layout;
