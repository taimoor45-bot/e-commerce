"use client";

import Sidebar from "./components/Sidebar";

const layout = ({children}) => {
  return (
    <main className="flex">
        <Sidebar/>
        <section className="flex-1 px-4 py-2">{children}</section>
    </main>
  )
}

export default layout
