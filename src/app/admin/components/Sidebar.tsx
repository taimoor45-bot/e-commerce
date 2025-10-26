"use client";
import Logo from "@/components/Shared/logo";
import { adminData, AdminItem } from "@/constant/data"; // import both data and type
import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  return (
    <aside className="flex flex-col border-r-2 h-screen md:w-[260px] w-[200px] px-4 py-6 bg-white">
      <div className="mb-8">
        <Logo />
      </div>
      <nav className="flex flex-col space-y-2">
        {adminData.map((item, index) => (
          <Tabs item={item} key={index} />
        ))}
      </nav>
      <div className="flex items-center justify-center gap-4 px-3 py-2 rounded-md ease-in-out  transition-all duration-200 mt-10 hover:bg-indigo-50">
        <Link href="/login" className="flex items-center gap-3">
        <h1>Logout</h1>
        <span className="h-4 w-5"><LogOut size={20}/></span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;

function Tabs({ item }: { item: AdminItem }) {
  const pathname = usePathname();
  const isSelected = pathname === item.link;

  return (
    <Link
      href={item.link}
      className={`flex items-center gap-3 px-3 py-2 rounded-md ease-in-out  transition-all duration-100 
        ${isSelected ? "text-white  bg-blue-500 hover:bg-blue-500 font-semibold" :""}
      `}
    >
      <span className="text-xl">{item.icon}</span>
      <h1 className="text-sm font-medium">{item.title}</h1>
    </Link>
  );
}
