import { notFound } from "next/navigation";
import BLCSLogo from "../../../../../public/Logo.svg";
import Image from "next/image";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";

const navigation = [
  { name: "Home", href: "/guardian" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "/guardian/events" },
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

type EventDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params; // await params here

  const event = events.find((e) => e.slug === slug);

  if (!event) return notFound();

  return (
    <div>
      <NavHeader/>

      <main className="p-8">
        <h1 className="text-2xl font-bold">{event.name}</h1>
        <p className="mt-2 text-gray-600">Date: {event.date}</p>
        <p className="mt-1 text-gray-600">Consent: {event.consent}</p>
        <p className="mt-4">{event.description}</p>
      </main>
    </div>
  );
}
