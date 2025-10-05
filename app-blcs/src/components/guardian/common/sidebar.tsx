"use client";

import Image from "next/image"
import { usePathname } from "next/navigation"
import Cookies from "js-cookie";

export default function ParentSidebar() {
  const userPathname = usePathname();
  const selectedChildId = Cookies.get("selectedChildId");

  const navigationItems = [
    { name: "Dashboard", href: `/guardian/childrens/${selectedChildId}/dashboard`, key: "dashboard" },

    { name: "Academic Progress", href: `/guardian/childrens/${selectedChildId}/academicprogress`, key: "academic",},
    
    { name: "Attendance", href: `/guardian/childrens/${selectedChildId}/attendance`, key: "attendance" },
    
    { name: "Behaviour", href: `/guardian/childrens/${selectedChildId}/behaviour`, key: "behaviour" },
    
    { name: "Teacher Communication", href: `/guardian/childrens/${selectedChildId}/communication`, key: "communication", },
    
    { name: "Change Child View", href: "/guardian/childrens", key: "change-child",},
  ];

  return (
    <aside className="sm:flex sm:flex-col sm:self-start bg-white w-full sm:w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
      <div className="p-4 flex flex-col items-center">
        <Image src="/student-avatar.png" alt="Child Avatar" width={80} height={80} className="rounded-full" />
        {/* info below needs to be changed to be dynamic (based on user logged in's child) */}
        <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2> 
        <p className="text-sm text-gray-600">Year 4 | Age 9</p>
        <p className="text-sm text-gray-600">Intermediate Level</p>
      </div>
      <nav className="mt-6">
        {navigationItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            className={`block px-4 py-2 ${
              item.href === userPathname
                ? "bg-emerald-100 text-emerald-900"
                : item.href === "/"
                  ? "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            {item.name}
          </a>
        ))}
      </nav>
    </aside>
  );
}

