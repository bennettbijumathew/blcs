"use client";
import Image from "next/image"
import { signOut } from "aws-amplify/auth"
import { useRouter } from "next/navigation"

interface ParentSidebarProps {
  activePage?: string
}

export default function ParentSidebar({ activePage }: ParentSidebarProps) {
  const router = useRouter()

  const navigationItems = [
    { name: "Dashboard", href: "/guardian/[childId]", key: "dashboard" },

    { name: "Academic Progress", href: "/guardian/[childId]/academicprogress", key: "academic",},

    { name: "Feedback", href: "/guardian/feedback", key: "feedback" },

    { name: "Assignments", href: "/guardian/[childId]/assignments", key: "assignments" },

    { name: "Attendance", href: "/guardian/[childId]/attendance", key: "attendance" },

    { name: "Behaviour", href: "/guardian/[childId]/behaviour", key: "behaviour" },

    { name: "Teacher Communication", href: "/guardian/[childId]/communication", key: "communication", },

    { name: "Sign Out", href: "#", key: "sign-out", action: async () => await signOut() }, //href: "/guardian/settings"

    { name: "Change Child View", href: "/guardian/[childId]/change-child", key: "change-child",},
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col lg:self-start bg-white w-64 rounded-lg shadow border-r border-gray-200 lg:pt-5">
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
            onClick={item.key === "sign-out" ? async (e) => {
              e.preventDefault();
              await signOut();
              router.replace("/login")
            } : undefined}
            className={`block px-4 py-2 ${
              activePage === item.key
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

