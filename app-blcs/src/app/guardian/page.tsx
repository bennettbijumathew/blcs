import Image from "next/image";
import Facebook from "../../../public/icons8-facebook-30.svg";
import BLCSLogo from "../../../public/Logo.svg";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Financial", href: "/financial" },
  { name: "Events", href: "guardian/events" },
  { name: "Children", href: "/children" },
];

const CL = [
  {
    question: "Age-Appropriate Learning Approach",
    answer:
      "Our curriculum is tailored to different age groups, ensuring children engage with language and cultural concepts appropriate to their development stage.",
  },
  {
    question: "Bengali Language Instruction",
    answer:
      "Our curriculum is tailored to different age groups, ensuring children engage with ",
  },
  {
    question: "Cultural integration",
    answer: "tkhkehd",
  },
];

const posts = [
  {
    id: 1,
    title: "Cultural Events",
    href: "#",
    description:
      "Help organize and participate in our vibrant cultural celebrations...",
    imageUrl: "/PohelaBoishakh.jpg",
  },
  {
    id: 2,
    title: "Class Room Support",
    href: "#",
    description: "Share your skills by volunteering as a teaching assistant...",
    imageUrl: "/Classroom.jpg",
  },
  {
    id: 3,
    title: "Community Outreach",
    href: "#",
    description:
      "Represent our school at multicultural festivals and community events...",
    imageUrl: "/Dance.jpg",
  },
];

const stayConnecteds = [
  {
    id: 1,
    title: "Parent Portal",
    href: "#",
    description: "Access your child's progress reports...",
    imageUrl: "/phone.png",
  },
  {
    id: 2,
    title: "Newsletter",
    href: "#",
    description: "Receive our monthly newsletter...",
    imageUrl: "/mail.png",
  },
  {
    id: 3,
    title: "Parent-Teacher Meetings",
    href: "#",
    description: "Schedule regular check-ins with teachers...",
    imageUrl: "/calender.png",
  },
];

export default function Home() {
  return (
    <div className="content-end justify-items-center min-h-screen">
      <header className="w-screen bg-emerald-900">
        <nav
          aria-label="Global"
          className="flex items-center justify-between  lg:px- pt-4"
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
          <div className="flex gap-x-6">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-white"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex flex-1 justify-end">
            <a href="#" className="text-sm font-semibold text-white">
              Log in <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </nav>
      </header>

      <div className="bg-lime-100 my-12 w-screen">
        <div className="px-6 py-24 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              For Parents & Guardians.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
              Join us in nurturing our children&apos;s connection to Bengali
              Language, culture, and heritage
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-green-300 px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-green-200"
              >
                Get Involved
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Parent and Guardian Involvement
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-12 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col items-start justify-between"
            >
              <div className="relative w-full">
                <Image
                  alt={post.title}
                  src={post.imageUrl}
                  width={400}
                  height={300}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
              <div className="max-w-xl mt-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <a href={post.href}>{post.title}</a>
                </h3>
                <p className="mt-3 text-sm text-gray-600">{post.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Stay Connected Section */}
      <main className="flex flex-col gap-8 items-center sm:items-start">
        <div className="bg-lime-100 my-12 w-screen">
          <h2 className="px-7 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Staying Connected
          </h2>
          <div className="mx-auto px-6 mt-16 grid max-w-2xl grid-cols-1 gap-10 lg:max-w-none lg:grid-cols-3">
            {stayConnecteds.map((item) => (
              <article
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <Image
                  alt={item.title}
                  src={item.imageUrl}
                  width={150}
                  height={150}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 150px"
                  className="mb-4 rounded-xl object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Curriculum Section */}
        <div className="mx-auto max-w-7xl px-6 py-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Curriculum & Learning
            </h2>
            <dl className="mt-12 divide-y divide-gray-900/10">
              {CL.map((item) => (
                <Disclosure key={item.question} as="div" className="py-6">
                  <dt>
                    <DisclosureButton className="group flex w-full justify-between text-left text-gray-900">
                      <span className="text-base font-semibold">
                        {item.question}
                      </span>
                      <span className="ml-6 flex h-7 items-center">
                        <PlusIcon className="size-6 group-data-[open]:hidden" />
                        <MinusIcon className="size-6 hidden group-data-[open]:block" />
                      </span>
                    </DisclosureButton>
                  </dt>
                  <DisclosurePanel as="dd" className="mt-2 pr-12">
                    <p className="text-base text-gray-600">{item.answer}</p>
                  </DisclosurePanel>
                </Disclosure>
              ))}
            </dl>
          </div>
        </div>
        <a
          href="https://maps.app.goo.gl/Sy3ReGKLGh4V499o9"
          className="-m-1.5 p-1.5"
        >
          <Image
            alt={"Map"}
            src={"/map.png"}
            width={550}
            height={450}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 150px"
            className="mb-4 rounded-xl object-cover"
          />
        </a>
      </main>

      {/* Footer */}
      <footer className="w-screen flex flex-wrap gap-6 justify-center bg-emerald-900 px-6 py-12">
        <div className="max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm">
          <h5 className="mb-2 text-2xl font-bold text-gray-900">
            Bengali Language & Cultural School
          </h5>
          <p className="text-gray-900">
            Cultivating a vibrant and inclusive space where Bengali language and
            culture thrive in Melbourne.
          </p>
        </div>

        <div className="max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm">
          <h5 className="mb-2 text-2xl font-bold text-gray-900">Quick Links</h5>
          <Image src={Facebook} alt="Facebook icon" width={30} height={30} />
        </div>

        <div className="max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm">
          <h5 className="mb-2 text-2xl font-bold text-gray-900">Contact Us</h5>
          <p className="text-gray-900">0452 624 045</p>
          <p className="text-gray-900">
            88 Rosebank Ave, Clayton South Vic 3169
          </p>

          <p className="text-gray-900">blcsmelb@gmail.com</p>
        </div>
      </footer>
    </div>
  );
}
