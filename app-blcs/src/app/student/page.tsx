"use client";

import {
  AcademicCapIcon,
  CalendarDaysIcon,
  Bars3Icon,
  XMarkIcon,
  HomeModernIcon,
  ArrowLeftEndOnRectangleIcon,
  BellAlertIcon,
  Cog6ToothIcon,
  HomeIcon,
  MicrophoneIcon,
  UserIcon,
  ChatBubbleLeftEllipsisIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import BLCSLogo from "../../../public/Logo.svg";
import { useState } from "react";

const mainNavLinks = [
  { name: "Home", href: "/", icon: <HomeIcon className="w-5 h-5" /> },
  {
    name: "Classes",
    href: "/student/classes",
    icon: <AcademicCapIcon className="w-5 h-5" />,
  },
  {
    name: "Timetable",
    href: "/student/timetable",
    icon: <CalendarDaysIcon className="w-5 h-5" />,
  },
  {
    name: "School Home Page",
    href: "/",
    icon: <HomeModernIcon className="w-5 h-5" />,
  },
  { name: "Events", href: "/", icon: <MicrophoneIcon className="w-5 h-5" /> },
  {
    name: "Messages",
    href: "/",
    icon: <ChatBubbleLeftEllipsisIcon className="w-5 h-5" />,
  },
  { name: "My Profile", href: "/", icon: <UserIcon className="w-5 h-5" /> },
  { name: "Settings", href: "/", icon: <Cog6ToothIcon className="w-5 h-5" /> },
  {
    name: "Log Out",
    href: "/",
    icon: <ArrowLeftEndOnRectangleIcon className="w-5 h-5" />,
  },
];

export default function StudentPage() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="w-full flex-1 content-center text-center bg-emerald-800 pt-2 relative flex items-center justify-between">
        <Image priority src={BLCSLogo} alt="BLCS logo" />

        <div className="flex-1"></div>

        <div className="flex items-center space-x-2 px-4">
          <button
            className="text-white hover:text-emerald-200 transition-colors p-2"
            aria-label="Home"
          >
            <HomeIcon className="h-6 w-6" />
          </button>
          <button
            className="text-white hover:text-emerald-200 transition-colors p-2"
            aria-label="Messages"
          >
            <ChatBubbleLeftEllipsisIcon className="h-6 w-6" />
          </button>
          <button
            className="text-white hover:text-emerald-200 transition-colors p-2"
            aria-label="Notifications"
          >
            <BellAlertIcon className="h-6 w-6" />
          </button>
          <button
            onClick={toggleNav}
            className={`text-white hover:text-emerald-200 transition-colors p-2 z-50 ${
              isNavOpen ? "invisible" : "visible"
            }`}
            aria-label="Toggle navigation menu"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Sidebar Nav */}
      <nav
        className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl transform transition-transform duration-300 ease-in-out z-40 ${
          isNavOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-end p-6 pb-0 flex-shrink-0">
            <button
              onClick={toggleNav}
              className="text-white hover:text-emerald-200 transition-colors p-2"
              aria-label="Close navigation menu"
            >
              <XMarkIcon className="h-8 w-8" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6">
            <div className="space-y-4 pt-2">
              {mainNavLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center px-4 py-4 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
                  onClick={() => setIsNavOpen(false)}
                >
                  <div className="mr-4 flex items-center justify-center flex-shrink-0">
                    <div className="w-5 h-5">{item.icon}</div>
                  </div>
                  <span className="font-medium text-lg leading-5">
                    {item.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <section className="h-full flex-1 p-4">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="mt-2">
          This is the student page content. You can display events, messages,
          etc. here.
        </p>
      </section>
    </div>
  );
}
