import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { Bars3Icon, ChatBubbleLeftEllipsisIcon, HomeIcon, UserIcon } from "@heroicons/react/24/outline";

// Interface for props that are received from the parent component.
// The props take the navigation's open state and the function to toggle the navigation's open state.
interface NavHeaderProps {
    toggleNav: () => void;
}

// List of links that are used for this component
const navLinks = [
    { name: "Home", href: "/teacher/home", icon: <HomeIcon className="size-6"/>},
    { name: "Messages", href: "/teacher/messages", icon: <ChatBubbleLeftEllipsisIcon className="size-6"/>},
    { name: "Profile", href: "/teacher/profile", icon: <UserIcon className="size-6"/>},
]

export default function NavHeader(props: NavHeaderProps) {
    return (
        <header className="h-fit w-full content-center text-center bg-emerald-800 pt-1.5 flex items-center justify-between"> 
            {/* BLCS Icon */}
            <Image
                priority
                src={BLCSLogo}
                alt="BLCS logo"
            />
            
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
                <a 
                    onClick={props.toggleNav}
                    aria-label="Toggle navigation menu"
                    className="text-white hover:text-emerald-200 transition-colors p-2"
                >
                    <Bars3Icon className="h-6 w-6" />
                </a>
            </div>
        </header>
    )
}