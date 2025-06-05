// components/Header.tsx
"use client";

import { FC } from "react";
import Image from "next/image";
import BLCSLogo from "../../../public/Logo.svg";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", href: "/guardian" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "/guardian/events" },
  { name: "Children", href: "./childrens" },
];

export const Header: FC = () => {
  return (
    <Disclosure as="header" className="bg-emerald-900">
      {({ open }) => (
        <>
          <nav
            aria-label="Global"
            className="flex items-center justify-between lg:pt-4"
          >
            {/* Logo */}
            <div className="flex flex-1">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">BLCS</span>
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

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-x-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-semibold text-white hover:underline"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Hamburger Icon (shown on small screens) */}
            <div className="md:hidden flex items-center">
              <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-white">
                {open ? (
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                )}
              </Disclosure.Button>
            </div>

            {/* Log out Link */}
            <div className="flex flex-1 justify-end lg:pr-10">
              <a href="#" className="text-sm font-semibold text-white">
                Log Out <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Panel (only visible when hamburger is open) */}
          <Disclosure.Panel className="md:hidden bg-emerald-900">
            <div className="pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Disclosure.Button
                  key={item.name}
                  as="a"
                  href={item.href}
                  className="block border-l-4 border-transparent pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-emerald-800 hover:border-emerald-700"
                >
                  {item.name}
                </Disclosure.Button>
              ))}
              <Disclosure.Button
                as="a"
                href="#"
                className="block border-l-4 border-transparent pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-emerald-800 hover:border-emerald-700"
              >
                Log Out <span aria-hidden="true">&rarr;</span>
              </Disclosure.Button>
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
};
