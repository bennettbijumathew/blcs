"use client";

import Image from "next/image"
import Link from "next/link";
import { usePathname } from "next/navigation"
import Cookies from "js-cookie";
import { useMemo } from "react"

export default function ParentSidebar() {
  const pathname = usePathname();
  const userPathname = usePathname();
  const selectedChildId = Cookies.get("selectedChildId");
  const selectedChildFirstName = Cookies.get("selectedChildFirstName") ?? null;
  const selectedChildLastName = Cookies.get("selectedChildLastName") ?? null;

  // Extract childId from the current pathname (announcements-backend implementation)
  const extractedChildId = useMemo(() => {
    if (!pathname) return "1";
    const match = pathname.match(/\/guardian\/(\d+)/);
    return match ? match[1] : "1"; // Default to "1" if no match
  }, [pathname]);

  // Determine which routing structure we're using
  const isNewStructure = pathname?.includes('/childrens/');
  const isOldStructure = pathname?.match(/\/guardian\/\d+/);

  // Choose the appropriate childId based on structure
  const childId = isNewStructure ? selectedChildId : extractedChildId;

  // Navigation items for new structure (HEAD implementation)
  const newStructureItems = [
    { name: "Dashboard", href: `/guardian/childrens/${selectedChildId}/dashboard`, key: "dashboard" },
    { name: "Academic Progress", href: `/guardian/childrens/${selectedChildId}/academicprogress`, key: "academic" },
    { name: "Attendance", href: `/guardian/childrens/${selectedChildId}/attendance`, key: "attendance" },
    { name: "Behaviour", href: `/guardian/childrens/${selectedChildId}/behaviour`, key: "behaviour" },
    { name: "Teacher Communication", href: `/guardian/childrens/${selectedChildId}/communication`, key: "communication" },
    { name: "Events", href: `/guardian/childrens/${selectedChildId}/events`, key: "events" },
    { name: "Change Child View", href: "/guardian/childrens", key: "change-child" },
  ];

  // Navigation items for old structure (announcements-backend implementation)
  const oldStructureItems = [
    { name: "Dashboard", href: `/guardian/${extractedChildId}`, key: "dashboard" },
    { name: "Academic Progress", href: `/guardian/${extractedChildId}/academicprogress`, key: "academic" },
    { name: "Assignments", href: `/guardian/${extractedChildId}/assignments`, key: "assignments" },
    { name: "Attendance", href: `/guardian/${extractedChildId}/attendance`, key: "attendance" },
    { name: "Behaviour", href: `/guardian/${extractedChildId}/behaviour`, key: "behaviour" },
    { name: "Teacher Communication", href: `/guardian/${extractedChildId}/communication`, key: "communication" },
    { name: "Change Child View", href: `/guardian/${extractedChildId}/change-child`, key: "change-child" },
  ];

  // Choose navigation items based on current structure
  let navigationItems;
  let currentPathname;

  if (isNewStructure) {
    // Use new structure (HEAD implementation)
    navigationItems = newStructureItems;
    currentPathname = userPathname;
  } else if (isOldStructure) {
    // Use old structure (announcements-backend implementation)
    navigationItems = oldStructureItems;
    currentPathname = pathname;
  } else {
    // Default to new structure if we can't determine
    navigationItems = newStructureItems;
    currentPathname = userPathname;
  }

  return (
    <aside className="sm:flex sm:flex-col sm:self-start bg-white w-full sm:w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
      <div className="p-4 flex flex-col items-center">
        <Image src="/student-avatar.png" alt="Child Avatar" width={80} height={80} className="rounded-full" />
        <h2 className="mt-2 text-lg font-semibold">{selectedChildFirstName} {selectedChildLastName}</h2>
        {/*<p className="text-sm text-gray-600">Year 4 | Age 9</p>*/}
        {/*<p className="text-sm text-gray-600">Intermediate Level</p>*/}
      </div>
      <nav className="mt-6">
        {navigationItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`block px-4 py-2 ${
              item.href === currentPathname
                ? "bg-emerald-100 text-emerald-900"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            {item.name}
          </Link>
        ))}
        
        {/* Debug info to show which structure is being used */}
        <div className="px-4 py-2 text-xs text-gray-400 border-t mt-2">
          <div>Using: {isNewStructure ? 'New Structure' : isOldStructure ? 'Old Structure' : 'Default (New)'}</div>
          <div>Child ID: {childId || 'N/A'}</div>
        </div>
      </nav>
    </aside>
  );
}
