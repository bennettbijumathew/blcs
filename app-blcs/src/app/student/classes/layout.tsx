// src/app/student/classes/layout.tsx
'use client'

import React, { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import {
  AcademicCapIcon,
  CalendarDaysIcon,
  Bars3Icon,
  XMarkIcon,
  HomeModernIcon,
} from "@heroicons/react/24/solid"
import {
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
} from "@heroicons/react/24/outline"
import Image from "next/image"
import BLCSLogo from "../../../../public/Logo.svg"

// Main navigation links
const mainNavLinks = [
  { name: "Home", href: "/", icon: <HomeIcon className="w-5 h-5" /> },
  { name: "Classes", href: "/student/classes", icon: <AcademicCapIcon className="w-5 h-5" /> },
  { name: "Timetable", href: "/", icon: <CalendarDaysIcon className="w-5 h-5" /> },
  { name: "School Home Page", href: "/", icon: <HomeModernIcon className="w-5 h-5" /> },
  { name: "Events", href: "/", icon: <MicrophoneIcon className="w-5 h-5" /> },
  { name: "Messages", href: "/", icon: <ChatBubbleLeftEllipsisIcon className="w-5 h-5" /> },
  { name: "My Profile", href: "/", icon: <UserIcon className="w-5 h-5" /> },
  { name: "Settings", href: "/", icon: <Cog6ToothIcon className="w-5 h-5" /> },
  { name: "Log Out", href: "/", icon: <ArrowLeftEndOnRectangleIcon className="w-5 h-5" /> },
]

// Quick access links
const quickAccessLinks = [
  { name: "About", href: "/student/classes/about", icon: <InformationCircleIcon className="w-5 h-5" /> },
  { name: "Announcements", href: "/student/classes/announcements", icon: <SpeakerWaveIcon className="w-5 h-5" /> },
  { name: "Zoom", href: "/student/classes/zoom", icon: <CameraIcon className="w-5 h-5" /> },
  { name: "Moodle", href: "/student/classes/moodle", icon: <MicrophoneIcon className="w-5 h-5" /> },
  { name: "Discussion", href: "/student/classes/discussions", icon: <ChatBubbleBottomCenterIcon className="w-5 h-5" /> },
  { name: "Assignment", href: "/student/classes/assignment", icon: <BookOpenIcon className="w-5 h-5" /> },
  { name: "Results", href: "/student/classes/results", icon: <TicketIcon className="w-5 h-5" /> },
  { name: "Schedule", href: "/student/classes/schedule", icon: <CalendarIcon className="w-5 h-5" /> },
]


export default function ClassesLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const router = useRouter()

  // Redirect from /student/classes to /student/classes/about (This will be in effect when Akaash makes it)
  useEffect(() => {
    if (typeof window !== "undefined" && pathname === "/student/classes") {
      router.push("/student/classes/about")
    }
  }, [pathname, router])

  const [isLeftMenuOpen, setIsLeftMenuOpen] = useState<boolean>(true)
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false)

  const toggleLeftMenu = () => {
    setIsLeftMenuOpen(!isLeftMenuOpen)
  }

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen)
  }

  return (
    <div className="min-h-screen bg-white relative">
      {/* Header with the logo and nav icons */}
      <header className="w-full flex-1 content-center text-center bg-emerald-800 pt-2 relative flex items-center justify-between px-4 z-50">
        {/* Logo */}
        <Image priority src={BLCSLogo} alt="BLCS logo" />

        {/* Centered space */}
        <div className="flex-1"></div>

        {/* Icons & Hamburger */}
        <div className="flex items-center space-x-2 z-50">
          {/* Home Icon */}
          <button className="text-white hover:text-emerald-200 p-2" aria-label="Home">
            <HomeIcon className="h-6 w-6" />
          </button>
          {/* Messages Icon */}
          <button className="text-white hover:text-emerald-200 p-2" aria-label="Messages">
            <ChatBubbleLeftEllipsisIcon className="h-6 w-6" />
          </button>
          {/* Notifications Icon */}
          <button className="text-white hover:text-emerald-200 p-2" aria-label="Notifications">
            <BellAlertIcon className="h-6 w-6" />
          </button>
          {/* Hamburger Button */}
          <button
            onClick={toggleNav}
            className={`text-white hover:text-emerald-200 p-2 z-50 ${
              isNavOpen ? "invisible" : "visible"
            }`}
            aria-label="Toggle navigation menu"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Side Navigation Menu (hamburger sliding in from right) */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
          isNavOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <div className="p-4 flex justify-end">
          <button
            onClick={toggleNav}
            className="text-white hover:text-emerald-200 transition-colors p-2"
            aria-label="Close navigation menu"
          >
            <XMarkIcon className="h-8 w-8" />
          </button>
        </div>
        {/* Navigation Links */}
        <div className="px-6 space-y-4">
          {mainNavLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center px-4 py-4 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
              onClick={() => setIsNavOpen(false)}
            >
              <div className="w-6 h-6 mr-4">{item.icon}</div>
              <span className="font-medium text-lg">{item.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar */}
        <div
          className={`${
            isLeftMenuOpen ? "w-72" : "w-14"
          } transition-all duration-300 ease-in-out border border-gray-400 rounded-lg bg-white relative mr-3 sm:mr-4 lg:mr-5 flex-shrink-0`}
        >
          {/* Toggle Sidebar Button */}
          <button
            onClick={toggleLeftMenu}
            className="absolute top-3 right-2 z-10 p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label={isLeftMenuOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            {isLeftMenuOpen ? (
              <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
            ) : (
              <ChevronRightIcon className="h-5 w-5 text-gray-600" />
            )}
          </button>

          {/* Sidebar Content */}
          <div className="p-4">
            <div
              className={`h-fit mb-4 pb-2 border-b-2 border-gray-500 ${
                !isLeftMenuOpen ? "hidden" : ""
              }`}
            >
              <h1 className="font-bold text-base">Quick Access</h1>
            </div>
            <div className={`space-y-3 mt-4 ${!isLeftMenuOpen ? "mt-8" : ""}`}>
              {quickAccessLinks.map((item) => (
                <a
                  key={`sidebar-${item.name}`}
                  href={item.href}
                  className="block font-semibold group"
                  title={!isLeftMenuOpen ? item.name : ""}
                >
                  <div
                    className={`flex items-center border border-gray-300 p-3 rounded-md hover:bg-gray-50 transition-colors ${
                      !isLeftMenuOpen ? "justify-center" : ""
                    }`}
                  >
                    <div className={`${isLeftMenuOpen ? "mr-3" : ""} flex-shrink-0`}>
                      {React.cloneElement(item.icon, { className: "w-5 h-5" })}
                    </div>
                    {isLeftMenuOpen && (
                      <div className="flex-1 min-w-0">
                        <p className="text-xs truncate">{item.name}</p>
                      </div>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  )
}
