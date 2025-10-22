import { useState } from "react";
import { 
  MicrophoneIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  InformationCircleIcon, 
  SpeakerWaveIcon, 
  CameraIcon, 
  ChatBubbleBottomCenterIcon, 
  BookOpenIcon, 
  CalendarIcon, 
  UserGroupIcon,
  UsersIcon,
  PencilSquareIcon
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "About", href: "/teacher/class/about", icon: <InformationCircleIcon className="w-5 h-5"/>},
  { name: "Announcements", href: "/teacher/class/announcements", icon: <SpeakerWaveIcon className="w-5 h-5"/>},
  { name: "Zoom", href: "/teacher/class/zoom", icon: <CameraIcon className="w-5 h-5"/>},
  { name: "Moodle", href: "/teacher/class/moodle", icon: <MicrophoneIcon className="w-5 h-5"/>},
  { name: "Discussion", href: "/teacher/class/discussions", icon: <ChatBubbleBottomCenterIcon className="w-5 h-5"/>},
  { name: "Assignments", href: "/teacher/class/assignments", icon: <BookOpenIcon className="w-5 h-5"/>},
  { name: "Results", href: "/teacher/class/results", icon: <PencilSquareIcon className="w-5 h-5"/>},
  { name: "Schedule", href: "/teacher/class/schedule", icon: <CalendarIcon className="w-5 h-5"/>},
  { name: "Attendance", href: "/teacher/class/attendance", icon: <UserGroupIcon className="w-5 h-5"/>},
  { name: "Students", href: "/teacher/class/students", icon: <UsersIcon className="w-5 h-5"/>}
]

export default function QuickAccessSidebar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname()
    
    return (
        <div className="flex flex-1 sm:flex-none lg:flex-none h-auto mb-4 sm:mb-0 lg:mb-0 sm:overflow-hidden lg:overflow-hidden relative">
            <div className={`
                transition-all duration-300 ease-in-out border border-gray-400 rounded-lg relative flex-shrink-0
                ${isSidebarOpen ? 'w-full sm:w-72 lg:w-72' : 'w-full sm:w-16 lg:w-16'}
            `}>
                <div className="p-4">
                    <div className={`
                            h-fit sm:mb-4 lg:mb-4 sm:pb-2 lg:pb-2 sm:border-b-2 lg:border-b-2 border-gray-400 flex justify-between
                            ${isSidebarOpen ? 'mb-4 pb-2 border-b-2' : ''}  
                        `}>
                        <h1 className={`
                            font-bold text-lg truncate
                            ${!isSidebarOpen && "block sm:hidden lg:hidden"}    
                        `}> 
                            Quick Access 
                        </h1>

                        {/* Toggles between expanded and collapsed state for the sidebar */}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label={isSidebarOpen ? "Collapsed sidebar" : "Expanded sidebar"}
                        >
                            {isSidebarOpen ? (
                                <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
                            ) : (
                                <ChevronRightIcon className="h-5 w-5 text-gray-600" />
                            )}
                        </button>
                    </div>

                    <div className={`space-y-3 ${isSidebarOpen ? 'lg:block' : 'hidden sm:block lg:block'}`}>
                        {/* Quick access items - separate from hamburger menu */}
                        {navLinks.map((link) => (
                            <a
                                key={`sidebar-${link.name}`}
                                href={link.href}
                                className="block font-semibold group"
                                title={!isSidebarOpen ? link.name : ''}
                            >
                                <div className={`
                                    flex items-center border border-gray-400 p-3 rounded-md hover:bg-gray-50 transition-colors 
                                    ${ !isSidebarOpen ? 'justify-center' : ''}
                                    ${ link.href === pathname ? 'bg-gray-100' : '' }
                                `}>
                                    <div className={`
                                        flex-shrink-0
                                        ${isSidebarOpen ? 'mr-3' : ''} 
                                    `}> 
                                        {link.icon}    
                                    </div>

                                    {isSidebarOpen && (
                                        <div className="flex-1 min-w-0"> 
                                            <p className="text-xs truncate">
                                                {link.name} 
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
