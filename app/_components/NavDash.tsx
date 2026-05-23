"use client";

import { useContext } from "react";
import { Context, ThemeSwitcher } from "@/app/exports";

const NavDash = () => {
  const context = useContext(Context);
  const { setGlobalSearch } = context!;

  return (
    <div className="flex gap-8 p-4 border-b border-white border-dashed bg-gradient">
      <input
        type="search"
        placeholder="Search here..."
        onChange={(e) => setGlobalSearch(e.target.value)}
        style={{ borderColor: "white", borderWidth: 1 }}
        className="text-white w-full"
      />
      <ThemeSwitcher />
    </div>
  );
};

export default NavDash;
