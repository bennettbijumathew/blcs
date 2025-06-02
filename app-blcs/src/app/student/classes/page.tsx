"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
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
  ChevronLeftIcon,
  ChevronRightIcon,
  InformationCircleIcon,
  SpeakerWaveIcon,
  CameraIcon,
  ChatBubbleBottomCenterIcon,
  ChatBubbleLeftEllipsisIcon,
  BookOpenIcon,
  TicketIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

const mainNavLinks = [
  { name: "Home", href: "/student", icon: <HomeIcon className="w-5 h-5" /> },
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
    href: "/student",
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

const quickAccessLinks = [
  {
    name: "About",
    href: "/student/classes/",
    icon: <InformationCircleIcon className="w-5 h-5" />,
  },
  {
    name: "Announcements",
    href: "/student/classes/announcements",
    icon: <SpeakerWaveIcon className="w-5 h-5" />,
  },
  {
    name: "Zoom",
    href: "/student/classes/zoom",
    icon: <CameraIcon className="w-5 h-5" />,
  },
  {
    name: "Moodle",
    href: "/student/classes/moodle",
    icon: <MicrophoneIcon className="w-5 h-5" />,
  },
  {
    name: "Discussion",
    href: "/student/classes/discussions",
    icon: <ChatBubbleBottomCenterIcon className="w-5 h-5" />,
  },
  {
    name: "Assignment",
    href: "/student/classes/assignment",
    icon: <BookOpenIcon className="w-5 h-5" />,
  },
  {
    name: "Results",
    href: "/student/classes/results",
    icon: <TicketIcon className="w-5 h-5" />,
  },
  {
    name: "Schedule",
    href: "/student/classes/schedule",
    icon: <CalendarIcon className="w-5 h-5" />,
  },
];

export default function ClassesPage() {
  const router = useRouter();
  const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Redirect to /about
  useEffect(() => {
    router.push("/student/classes");
  }, [router]);

  const toggleLeftMenu = () => setIsLeftMenuOpen((prev) => !prev);
  const toggleNav = () => setIsNavOpen((prev) => !prev);

  return (
    <div className="min-h-screen bg-white relative">
      {/* Header */}
      <header className="w-full bg-emerald-800 pt-2 flex items-center justify-between px-4 z-50">
        <Image priority src={BLCSLogo} alt="BLCS logo" />
        <div className="flex-1" />
        <div className="flex items-center space-x-2">
          <button
            className="text-white hover:text-emerald-200 p-2"
            aria-label="Home"
          >
            <HomeIcon className="h-6 w-6" />
          </button>
          <button
            className="text-white hover:text-emerald-200 p-2"
            aria-label="Messages"
          >
            <ChatBubbleLeftEllipsisIcon className="h-6 w-6" />
          </button>
          <button
            className="text-white hover:text-emerald-200 p-2"
            aria-label="Notifications"
          >
            <BellAlertIcon className="h-6 w-6" />
          </button>
          <button
            onClick={toggleNav}
            className={`text-white hover:text-emerald-200 p-2 ${
              isNavOpen ? "invisible" : "visible"
            }`}
            aria-label="Toggle navigation"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Slide-in Nav */}
      <nav
        className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl z-50 transform transition-transform duration-300 ${
          isNavOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-end">
          <button
            onClick={toggleNav}
            className="text-white hover:text-emerald-200 p-2"
            aria-label="Close navigation menu"
          >
            <XMarkIcon className="h-8 w-8" />
          </button>
        </div>
        <div className="px-6 space-y-4">
          {mainNavLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center px-4 py-4 text-white hover:bg-emerald-600 rounded-lg border border-emerald-600 hover:border-emerald-500"
              onClick={() => setIsNavOpen(false)}
            >
              <div className="w-6 h-6 mr-4">{item.icon}</div>
              <span className="font-medium text-lg">{item.name}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar */}
        <aside
          className={`${
            isLeftMenuOpen ? "w-72" : "w-14"
          } transition-all duration-300 border border-gray-400 rounded-lg bg-white mr-5 flex-shrink-0 relative`}
        >
          <button
            onClick={toggleLeftMenu}
            className="absolute top-3 right-2 z-10 p-2 rounded-full hover:bg-gray-100"
            aria-label="Toggle sidebar"
          >
            {isLeftMenuOpen ? (
              <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
            ) : (
              <ChevronRightIcon className="h-5 w-5 text-gray-600" />
            )}
          </button>

          <div className="p-4">
            {isLeftMenuOpen && (
              <div className="mb-4 pb-2 border-b-2 border-gray-500">
                <h1 className="font-bold text-base">Quick Access</h1>
              </div>
            )}
            <div className={`space-y-3 mt-4 ${!isLeftMenuOpen ? "mt-8" : ""}`}>
              {quickAccessLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block font-semibold group"
                  title={!isLeftMenuOpen ? item.name : ""}
                >
                  <div
                    className={`flex items-center border border-gray-300 p-3 rounded-md hover:bg-gray-50 ${
                      !isLeftMenuOpen ? "justify-center" : ""
                    }`}
                  >
                    <div
                      className={`${
                        isLeftMenuOpen ? "mr-3" : ""
                      } flex-shrink-0`}
                    >
                      {item.icon}
                    </div>
                    {isLeftMenuOpen && (
                      <p className="text-xs truncate">{item.name}</p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-4">
          <h1 className="text-2xl font-bold">Classes</h1>
          <p>Redirecting to the About page...</p>
        </main>
      </div>
    </div>
  );
}
