import { notFound } from "next/navigation";
import BLCSLogo from "../../../../../public/Logo.svg";
import Image from "next/image";

// Helper function (same as used in list)
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

const navigation = [
  { name: "Home", href: "/guardian" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "./events" },
  { name: "Children", href: "/children" },
];
const events = [
  {
    name: "Dance Practice",
    date: "Wednesday, 9 April 2025",
    consent: "Yes",
    slug: "dance-practice",
    description:
      "Weekly dance practice for the senior students at the main hall.",
  },
  {
    name: "Chess club",
    date: "Wednesday, 9 April 2025",
    consent: "No",
    slug: "chess-club",
    description: "Students participate in the inter-school chess tournament.",
  },
];

export default function EventDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const event = events.find((e) => slugify(e.name) === params.slug);

  if (!event) return notFound();

  return (
    <div>
      <header className="w-screen bg-emerald-900">
        <nav
          aria-label="Global"
          className="flex items-center justify-between lg:px- pt-4"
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
      <div className="p-8">
        <h1 className="text-2xl font-bold">{event.name}</h1>
        <p className="mt-2 text-gray-600">Date: {event.date}</p>
        <p className="mt-1 text-gray-600">Consent: {event.consent}</p>
        <p className="mt-4">{event.description}</p>
      </div>
    </div>
  );
}
