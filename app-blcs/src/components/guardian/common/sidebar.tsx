"use client";

import Image from "next/image"
import Link from "next/link";
import { usePathname } from "next/navigation"
import { useMemo } from "react"

export default function ParentSidebar() {
  const pathname = usePathname();

  // Extract childId from the current pathname
  const childId = useMemo(() => {
    if (!pathname) return "1";
    const match = pathname.match(/\/guardian\/(\d+)/);
    return match ? match[1] : "1"; // Default to "1" if no match
  }, [pathname]);

  const navigationItems = [
    { name: "Dashboard", href: `/guardian/${childId}`, key: "dashboard" },
    { name: "Academic Progress", href: `/guardian/${childId}/academicprogress`, key: "academic" },
    { name: "Assignments", href: `/guardian/${childId}/assignments`, key: "assignments" },
    { name: "Attendance", href: `/guardian/${childId}/attendance`, key: "attendance" },
    { name: "Behaviour", href: `/guardian/${childId}/behaviour`, key: "behaviour" },
    { name: "Teacher Communication", href: `/guardian/${childId}/communication`, key: "communication" },
    { name: "Change Child View", href: `/guardian/${childId}/change-child`, key: "change-child" },
  ];

  return (
    <aside className="sm:flex sm:flex-col sm:self-start bg-white w-full sm:w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
      <div className="p-4 flex flex-col items-center">
        <Image src="/student-avatar.png" alt="Child Avatar" width={80} height={80} className="rounded-full" />
        <h2 className="mt-2 text-lg font-semibold">Cameron Wolley</h2> 
        <p className="text-sm text-gray-600">Year 4 | Age 9</p>
        <p className="text-sm text-gray-600">Intermediate Level</p>
      </div>
      <nav className="mt-6">
        {navigationItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`block px-4 py-2 ${
              item.href === pathname
                ? "bg-emerald-100 text-emerald-900"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
