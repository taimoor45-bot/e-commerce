"use client";
import Header from "./components/header";
import Sidebar from "./components/Sidebar";
import React, { useState } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebaropen, setSidebaropen] = useState(false);
  return (
    <main className="flex">
      <div className=" hidden md:block ">
        <Sidebar/>
        </div>
        <div className={`md:hidden block ${sidebaropen ? "block" : "hidden"}`}>
        <Sidebar/>
        </div>
        <div className="flex-1 flex flex-col md:min-h-screen">
          <Header tooglebar={()=>setSidebaropen(!sidebaropen)}/>
        <section className="flex-1   bg-indigo-50">{children}</section>
        </div>
    </main>
  )
}

export default Layout
