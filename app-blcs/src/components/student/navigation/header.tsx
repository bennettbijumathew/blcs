import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { BellAlertIcon, HomeIcon, ChatBubbleLeftEllipsisIcon, Bars3Icon } from "@heroicons/react/24/outline";

// List of links that are used for this component
const navLinks = [
    { name: "Home", href: "/student/homepage/classes", icon: <HomeIcon className="h-6 w-6" />},
    { name: "Messages", href: "/student/homepage/messages", icon: <ChatBubbleLeftEllipsisIcon className="h-6 w-6" />},
    { name: "Notifictions", href: "", icon: <BellAlertIcon className="h-6 w-6" />},
]

// Interface for props that are received from the parent component.
// The props take the navigation's open state and the function to toggle the navigation's open state.
interface NavHeaderProps {
    isNavOpen: boolean;
    toggleNav: () => void;
}

export default function NavHeader({isNavOpen, toggleNav}: NavHeaderProps) {
    return (
        <header className="h-fit w-full flex-1 content-center text-center bg-emerald-800 pt-2 flex items-center justify-between"> 
            {/* BLCS Icon */}
            <Image
                priority
                src={BLCSLogo}
                alt="BLCS logo"
            />
            
            {/* Navbar Icons and Hamburger Menu */}
            <div className="flex items-center space-x-2 px-4">
                {/* Shows all the navigation links */}
                {navLinks.map((item) => (
                    <a 
                        className="text-white hover:text-emerald-200 transition-colors p-2"
                        aria-label={item.name}
                        href={item.href}
                        key={item.name}
                    >
                        {item.icon}
                    </a>
                ))}
                
                {/* Shows the menu button, when user click it, the sidebar will pop out */}
                <button 
                    onClick={toggleNav}
                    aria-label="Toggle navigation menu"
                    className={`text-white hover:text-emerald-200 transition-colors p-2 
                        ${ isNavOpen ? 'invisible' : 'visible'}` 
                    }
                >
                    <Bars3Icon className="h-6 w-6" />
                </button>
            </div>
        </header>
    )
}