"use client";
import Header from "./components/header";
import Sidebar from "./components/Sidebar";
import React, { useState } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebaropen, setSidebaropen] = useState(false);
  return (
   <main className="flex">
  <div className="hidden md:block">
    <Sidebar />
  </div>

  <div
    className={`fixed inset-y-0 left-0 z-50 w-64 bg-white md:hidden transform ${
      sidebaropen ? "translate-x-0" : "-translate-x-full"
    } transition-transform duration-300 ease-in-out`}
  >
    <Sidebar />
  </div>

  <div className="flex-1 flex flex-col md:min-h-screen">
    <Header tooglebar={() => setSidebaropen(!sidebaropen)} sidebaropen={sidebaropen} />
    <section className="flex-1 bg-indigo-50">{children}</section>
  </div>
</main>

  )
}

export default Layout
