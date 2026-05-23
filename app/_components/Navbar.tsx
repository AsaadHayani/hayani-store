"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { COOKIES, ThemeSwitcher } from "@/app/exports";
import { X, Menu } from "lucide-react";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsLoggedIn(!!COOKIES.get("Bearer"));
  }, []);

  return (
    <header className="bg-gradient relative">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <h2 className="text-2xl font-bold text-white">Hayani Store</h2>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden sm:flex items-center gap-3">
          {isLoggedIn && (
            <Link
              href="/dashboard"
              style={{ padding: 10, borderRadius: 50 }}
              className="my-btn text-white border"
            >
              Dashboard
            </Link>
          )}

          <Link
            href="/all-products"
            style={{ padding: 10, borderRadius: 50 }}
            className="my-btn text-white border"
          >
            All Products
          </Link>

          <ThemeSwitcher />
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="sm:hidden border text-white"
          style={{ borderRadius: 50, padding: 10 }}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="sm:hidden absolute top-16 left-0 w-full space-y-4 bg-gradient p-4 z-50">
          {isLoggedIn && (
            <Link
              href="/dashboard"
              className="text-white border my-btn block text-center"
              style={{ borderRadius: 50 }}
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
          )}

          <Link
            href="/all-products"
            className="text-white border my-btn block text-center"
            style={{ borderRadius: 50 }}
            onClick={() => setIsOpen(false)}
          >
            All Products
          </Link>

          <div className="text-center">
            <ThemeSwitcher />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
