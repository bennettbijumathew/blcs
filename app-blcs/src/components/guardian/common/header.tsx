import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";
import { HomeIcon, ChatBubbleLeftEllipsisIcon, Bars3Icon } from "@heroicons/react/24/outline";

// List of links that are used for this component
const navLinks = [
  { name: "Home", href: "/guardian" },
  { name: "Events", href: "/guardian/events" },
  { name: "Childrens", href: "/guardian/childrens" },
];

export default function NavHeader() {
    return (
        <header className="bg-emerald-800">
            <nav
                aria-label="Global"
                className="flex items-center justify-between"
            >
                <div className="flex pt-4">
                    <a href="/guardian" >
                        <span className="sr-only">
                            Your Company
                        </span>

                        <Image
                            priority
                            src={BLCSLogo}
                            alt="BLCS logo"
                            width={200}
                            height={40}
                            className="float-left"
                        />
                    </a>
                </div>

                <div className="flex flex-1 justify-end gap-x-2 pr-10">
                    {navLinks.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="text-sm font-semibold text-white hover:bg-emerald-700 p-2 rounded-md"
                    >
                        {item.name}
                    </a>
                    ))}
                </div>
            </nav>
        </header>
    )
}