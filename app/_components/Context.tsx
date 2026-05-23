"use client";

import { createContext, useEffect, useState, ReactNode } from "react";

interface AppContextType {
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
}

export const Context = createContext<AppContextType | undefined>(undefined);

const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [globalSearch, setGlobalSearch] = useState<string>("");

  return (
    <Context.Provider
      value={{
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
