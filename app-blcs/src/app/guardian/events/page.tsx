
import Image from "next/image";
import BLCSLogo from "../../../../public/Logo.svg";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "/events" },
  { name: "Children", href: "/children" },
];
export default function events() {
  return (
    <div className=" content-end justify-items-center min-h-screen    ">
      <header className=" w-screen bg-emerald-900">
        <nav
          aria-label="Global"
          className=" flex items-center justify-between  lg:px- pt-4"
        >
          <div className="flex flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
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
          <div className="flex gap-x-12">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm/6 font-semibold text-white"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex flex-1 justify-end">
            <a href="#" className="text-sm/6 font-semibold text-white">
              Log in <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </nav>
      </header>
    </div>
  );
}
