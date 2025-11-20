import {
  HomeIcon,
  MicrophoneIcon,
  UserIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  HomeModernIcon,
  XMarkIcon,
  ArrowRightStartOnRectangleIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";
import { signOut } from "aws-amplify/auth";
import { useRouter } from "next/navigation";

// List of links that are used for this component
const navLinks = [
  { name: "Home", href: "/student", icon: <HomeIcon className="size-5" /> },
  {
    name: "Classes",
    href: "/student/class-list",
    icon: <AcademicCapIcon className="size-5" />,
  },
  {
    name: "Timetable",
    href: "/student/timetable",
    icon: <CalendarDaysIcon className="size-5" />,
  },
  {
    name: "School Home Page",
    href: "https://blcsmelb.org/",
    icon: <HomeModernIcon className="size-5" />,
    external: true,
  },
  {
    name: "Events",
    href: "/student/events",
    icon: <MicrophoneIcon className="size-5" />,
  },
  {
    name: "Moodle",
    href: process.env.NEXT_PUBLIC_MOODLE_LINK,
    icon: <LightBulbIcon className="w-5 h-5" />,
    external: true,
  },
  {
    name: "My Profile",
    href: "/student/profile",
    icon: <UserIcon className="size-5" />,
  },
];

// Interface for props that are received from the parent component.
// The props take the navigation's open state and the function to toggle the navigation's open state.
interface NavHeaderProps {
  isNavOpen: boolean;
  toggleNav: () => void;
}

export default function NavSidebar({ isNavOpen, toggleNav }: NavHeaderProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace("/login");
  };

  return (
    <nav
      className={`fixed top-0 right-0 h-full w-80 bg-emerald-700 shadow-xl transform transition-transform duration-300 ease-in-out z-40
            ${isNavOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex flex-col h-full">
        {/* Header with close button */}
        <div className="flex justify-end p-6 pb-0 flex-shrink-0">
          <button
            onClick={toggleNav}
            className="text-white hover:text-emerald-200 transition-colors p-2 mt-3 mb-4"
            aria-label="Close navigation menu"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Scrollable Navigation Content */}
        <div className="flex-1 px-6">
          <div className="space-y-3">
            {navLinks.map((link) => {
              // Check if the link is external and should open in a new window
              const isExternal = link.external;
              if (isExternal) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-3 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
                  >
                    <div className="mr-4 flex items-center justify-center flex-shrink-0">
                      <div className="w-5 h-5">{link.icon}</div>
                    </div>
                    <span className="font-medium text-lg leading-5">
                      {link.name}
                    </span>
                  </a>
                );
              } else {
                // For internal links, use normal anchor tags
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="flex items-center px-4 py-3 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500"
                  >
                    <div className="mr-4 flex items-center justify-center flex-shrink-0">
                      <div className="w-5 h-5">{link.icon}</div>
                    </div>
                    <span className="font-medium text-lg leading-5">
                      {link.name}
                    </span>
                  </a>
                );
              }
            })}

            <a
              onClick={handleSignOut}
              className="flex items-center px-4 py-3 text-white hover:bg-emerald-600 rounded-lg transition-colors border border-emerald-600 hover:border-emerald-500 cursor-pointer"
            >
              <div className="mr-4 flex items-center justify-center flex-shrink-0">
                <div className="w-5 h-5">
                  <ArrowRightStartOnRectangleIcon className="size-5" />
                </div>
              </div>

              <span className="font-medium text-lg leading-5">Log Out</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
