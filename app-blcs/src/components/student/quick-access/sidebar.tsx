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
    const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(true);
    
    const toggleLeftMenu = () => {
		setIsLeftMenuOpen(!isLeftMenuOpen);
	};

    return (
        <div className="flex h-auto md:overflow-hidden lg:overflow-hidden relative">
            <div className={`${isLeftMenuOpen ? 'w-72' : 'w-14'} transition-all duration-300 ease-in-out border border-gray-400 rounded-lg bg-white relative mr-3 sm:mr-4 lg:mr-5 flex-shrink-0`}>
                {/* Expand and Collapse Button for Quick Access Sidebar */}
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

                {/* Left Sidebar Content */}
                <div className="p-4">
                    <div className={`h-fit mb-4 pb-2 border-b-2 border-gray-500 ${!isLeftMenuOpen && 'hidden'}`}>
                        <h1 className="font-bold text-base"> 
                            Quick Access 
                        </h1>
                    </div>

                    <div className={`space-y-3 mt-4 ${!isLeftMenuOpen && 'mt-8'}`}>
                        {/* Quick access items - separate from hamburger menu */}
                        {navLinks.map((link) => (
                            <a
                                key={`sidebar-${link.name}`}
                                href={link.href}
                                className="block font-semibold group"
                                title={!isLeftMenuOpen ? link.name : ''}
                            >
                                <div className={`flex items-center border border-gray-300 p-3 rounded-md hover:bg-gray-50 transition-colors ${
                                    !isLeftMenuOpen ? 'justify-center' : ''
                                }`}>
                                    <div className={`${isLeftMenuOpen ? 'mr-3' : ''} flex-shrink-0`}> 
                                        {link.icon}		
                                    </div>

                                    {isLeftMenuOpen && (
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