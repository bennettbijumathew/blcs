"use client"

import Link from "next/link"
import {
  AcademicCapIcon,
  BookOpenIcon,
  UserCircleIcon,
  CalendarDaysIcon,
  FilmIcon,
  MapIcon,
} from "@heroicons/react/24/solid";
import { usePathname } from "next/navigation"

// Interfaces that are used throughout the code.
interface HomeView {
	name: string
	link: string
	icon: React.ReactNode
}

const views: HomeView[] = [
  {
    name: "Moodle",
    link: "/student/home/moodle",
    icon: <BookOpenIcon className="size-8 sm:size-9 lg:size-10" />,
  },
  {
    name: "Classes",
    link: "/student/home/classes",
    icon: <AcademicCapIcon className="size-8 sm:size-9 lg:size-10" />,
  },
  {
    name: "Timetable",
    link: "/student/home/timetable",
    icon: <CalendarDaysIcon className="size-8 sm:size-9 lg:size-10" />,
  },
  {
    name: "Profile",
    link: "/student/home/profile",
    icon: <UserCircleIcon className="size-8 sm:size-9 lg:size-10" />,
  },
  {
    name: "Events",
    link: "/student/home/events",
    icon: <FilmIcon className="size-8 sm:size-9 lg:size-10" />,
  },
  {
    name: "BLCS Website",
    link: "/student/home/school",
    icon: <MapIcon className="size-8 sm:size-9 lg:size-10" />,
  },
];

// For the student homepage, the layout is created with a place to store the page's current view such as events list. 
export default function HomeViewButtons() {
    const pathname = usePathname()

    return (
        <>
            {views.map((item) => (
                <Link
                    key={item.name}
                    href={item.link}
                    className="h-full font-semibold"
                >
                    <div className={`
                        flex items-center justify-between h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100 transition-colors
                        ${item.link == pathname ? "bg-gray-100" : null }
                    `}>
                        {item.icon}

                        <p className="text-right select-none">{item.name}</p>
                    </div>
                </Link>
            ))}
        </>
    )
}