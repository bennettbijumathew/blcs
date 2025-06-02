import { useState } from "react";
import { MicrophoneIcon, ChevronLeftIcon, ChevronRightIcon, InformationCircleIcon, SpeakerWaveIcon, CameraIcon, ChatBubbleBottomCenterIcon, BookOpenIcon, TicketIcon, CalendarIcon } from "@heroicons/react/24/outline";

const navLinks = [
	{ name: "About", href: "/", icon: <InformationCircleIcon className="w-5 h-5"/>},
	{ name: "Announcements", href: "/", icon: <SpeakerWaveIcon className="w-5 h-5"/>},
	{ name: "Zoom", href: "/", icon: <CameraIcon className="w-5 h-5"/>},
	{ name: "Moodle", href: "/", icon: <MicrophoneIcon className="w-5 h-5"/>},
	{ name: "Discussion", href: "/", icon: <ChatBubbleBottomCenterIcon className="w-5 h-5"/>},
	{ name: "Assignment", href: "/", icon: <BookOpenIcon className="w-5 h-5"/>},
	{ name: "Results", href: "/", icon: <TicketIcon className="w-5 h-5"/>},
	{ name: "Schedule", href: "/", icon: <CalendarIcon className="w-5 h-5"/>},
]

export default function QuickAccessSidebar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    
    return (
        <div className="flex h-auto md:overflow-hidden lg:overflow-hidden relative">
            <div className={`
                transition-all duration-300 ease-in-out border border-gray-400 rounded-lg relative mr-3 sm:mr-4 lg:mr-5 flex-shrink-0
                ${isSidebarOpen ? 'w-72' : 'w-16'}
            `}>
                {/* Left Sidebar Content */}
                <div className="p-4">
                    <div className={`
                        h-fit mb-4 pb-2 border-b-2 border-gray-500 flex justify-between
                    `}>
                        <h1 className={`
                            font-bold text-lg truncate
                            ${!isSidebarOpen && "hidden"}    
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

                    <div className="space-y-3">
                        {/* Quick access items - separate from hamburger menu */}
                        {navLinks.map((link) => (
                            <a
                                key={`sidebar-${link.name}`}
                                href={link.href}
                                className="block font-semibold group"
                                title={!isSidebarOpen ? link.name : ''}
                            >
                                <div className={`
                                    flex items-center border border-gray-300 p-3 rounded-md hover:bg-gray-50 transition-colors 
                                    ${ !isSidebarOpen ? 'justify-center' : ''}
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