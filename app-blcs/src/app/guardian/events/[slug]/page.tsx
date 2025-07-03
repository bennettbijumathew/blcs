import { notFound } from "next/navigation";
import NavHeader from "@/components/guardian/common/header";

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
    name: "Chess Club",
    date: "Wednesday, 9 April 2025",
    consent: "No",
    slug: "chess-club",
    description: "Students participate in the inter-school chess tournament.",
  },
  {
    name: "Cultural Dress Day",
    date: "Friday, 18 April 2025",
    consent: "Yes",
    slug: "cultural-dress-day",
    description:
      "Students are invited to wear traditional attire to celebrate Bengali New Year.",
  },
  {
    name: "Parent-Teacher Meeting",
    date: "Saturday, 19 April 2025",
    consent: "No",
    slug: "parent-teacher-meeting",
    description:
      "An opportunity for parents to meet teachers and discuss student progress.",
  },
  {
    name: "Art Workshop",
    date: "Monday, 21 April 2025",
    consent: "Yes",
    slug: "art-workshop",
    description:
      "A creative workshop focused on traditional Bengali folk art and crafts.",
  },
  {
    name: "Language Recital",
    date: "Thursday, 24 April 2025",
    consent: "Yes",
    slug: "language-recital",
    description:
      "Students will perform short poems and dialogues in Bengali to build confidence.",
  },
  {
    name: "Excursion to Cultural Centre",
    date: "Tuesday, 29 April 2025",
    consent: "Yes",
    slug: "excursion-cultural-centre",
    description:
      "A supervised visit to the Bengali Cultural Centre to explore language, history, and artefacts.",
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
