import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { HomeIcon } from "@heroicons/react/24/outline";

// List of links that are used for this component
const navLinks = [
    { name: "Home", href: "/teacher/home", icon: <HomeIcon className="size-6"/>},
]

export default function NavHeader() {
    return (
        <header className="h-full w-full content-center text-center bg-emerald-800 pt-2 flex items-center justify-between"> 
            {/* BLCS Icon */}
            <Image
                priority
                src={BLCSLogo}
                alt="BLCS logo"
                className="w-38 sm:w-fit lg:w-fit"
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
            </div>
        </header>
    )
}