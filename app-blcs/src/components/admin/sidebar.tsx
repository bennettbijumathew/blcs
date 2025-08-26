import { usePathname } from "next/navigation";
import Image from "next/image";
import BLCSLogo from "../../../public/Logo.svg";
import Link from "next/link"; 
import {
  HomeIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  UsersIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  ArchiveBoxIcon,
} from "@heroicons/react/24/outline";
import { WalletIcon } from "lucide-react";

const navLinks = [
  { name: "Dashboard", href: "/admin", icon: <HomeIcon className="w-5 h-5" /> },
  { name: "Moodle", href: "/admin/moodle", icon: <BookOpenIcon className="w-5 h-5" /> },
  { name: "Events", href: "/admin/events", icon: <CalendarDaysIcon className="w-5 h-5" /> },
  { name: "Students", href: "/admin/students", icon: <UsersIcon className="w-5 h-5" /> },
  { name: "Teachers", href: "/admin/teachers", icon: <UserGroupIcon className="w-5 h-5" /> },
  { name: "Guardians", href: "/admin/guardians", icon: <ShieldCheckIcon className="w-5 h-5" /> },
  { name: "Reports", href: "/admin/reports", icon: <DocumentTextIcon className="w-5 h-5" /> },
  { name: "Backlog", href: "/admin/backlog", icon: <ArchiveBoxIcon className="w-5 h-5" /> },
  { name: "Feedback", href: "/admin/feedback", icon: <WalletIcon className="w-5 h-5" /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-40 bg-green-700 min-h-screen flex flex-col">
      {/* Header */}
      <div className=" text-white text-center border-b border-green-600">
         {/* BLCS Icon */}
            <Image
                priority={true}
                src={BLCSLogo}
                alt="BLCS logo"
                className="select-none"
            />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 p-2 px-4 space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`
              flex items-center px-4 py-3 text-sm font-medium transition-colors rounded-lg
              ${
                pathname === link.href
                  ? "bg-red-500 text-white"
                  : "text-white hover:bg-green-600"
              }
            `}
          >
            <div className="mr-3">{link.icon}</div>
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}