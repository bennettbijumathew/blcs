
import Image from "next/image";
import Link from "next/link";
import BLCSLogo from "../../../public/Logo.svg";

const navLinks = [
  { name: "Home", href: "/home" },
  { name: "Login Portal", href: "/login" }
];

export default function PublicHeader() {
  return (
    <header className="w-full bg-emerald-800">
      <nav
        aria-label="Global"
        className="flex items-center justify-between"
      >
        <div className="flex pt-1.5">
          <Link href="/">
            <span className="sr-only">
              Bengali Language & Cultural School
            </span>
            <Image
              priority
              src={BLCSLogo}
              alt="BLCS logo"
              className="float-left"
            />
          </Link>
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
  );
}
