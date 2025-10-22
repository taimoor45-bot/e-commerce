"use client";
import Logo from "@/components/Shared/logo";
import { adminData, AdminItem } from "@/constant/data"; // import both data and type
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  return (
    <aside className="flex flex-col border-r-2 h-screen w-64 px-4 py-6 bg-white">
      <div className="mb-8">
        <Logo />
      </div>
      <nav className="flex flex-col space-y-4">
        {adminData.map((item, index) => (
          <Tabs item={item} key={index} />
        ))}
      </nav>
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
      className={`flex items-center gap-3 px-3 py-2 rounded-md ease-in-out  transition-all duration-200 
        ${isSelected ? "text-white  bg-blue-500 hover:bg-blue-500 font-semibold" :""}
      `}
    >
      <span className="text-xl">{item.icon}</span>
      <h1 className="text-sm font-medium">{item.title}</h1>
    </Link>
  );
}
