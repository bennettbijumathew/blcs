import Image from "next/image";
import Facebook from "../../../public/icons8-facebook-30.svg";
import BLCSLogo from "../../../public/Logo.svg";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { MinusSmallIcon, PlusSmallIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Financial", href: "/financial" },
  { name: "Event", href: "/event" },
  { name: "Children", href: "/children" },
];

const CL = [
  {
    question: "Age-Appropriate Learning Approach",
    answer:
      "Our curriculum is tailored to different age groups, ensuring children engage with language and cultural concepts appropriate to their development stage. We use interactive methods including songs, stories, and play-based learning for younger students, while older students engage with more structured language instruction and cultural discussions.",
  },
  {
    question: "Bengali Language Instruction",
    answer:
      "Our curriculm is tailored to different age groups, ensuring children engage with ",
  },
  { question: "Cultural integration",
    answer: "tkhkehd"
  },
];

const posts = [
  {
    id: 1,
    title: "Cultural Events",
    href: "#",
    description:
      "Help organize and participate in our vibrant cultural celebrations, including Pohela Boishakh, Durga Puja, and more.",
    imageUrl: "/PohelaBoishakh.jpg",
  },
  {
    id: 2,
    title: "Class Room Support",
    href: "#",
    description:
      "Share your skills by volunteering as a teaching assistant, helping with reading practice, or preparing educational materials.",
    imageUrl: "/Classroom.jpg",
  },
  {
    id: 3,
    title: "Community Outreach",
    href: "#",
    description:
      "Represent our school at multicultural festivals and community events across Melbourne by showcasing the richness of Bengali culture through traditional music, dance, food, clothing, and storytelling, while fostering cross-cultural understanding and pride in our heritage.",
    imageUrl: "/Dance.jpg",
  },
];

const stayConnecteds = [
  {
    id: 1,
    title: "Parent Portal",
    href: "#",
    description:
      "Access your child's progress reports, curriculum materials, and upcoming events through our secure parent portal.",
    imageUrl: "/phone.png",
  },
  {
    id: 2,
    title: "Newsletter",
    href: "#",
    description:
      "Receive our monthly newsletter featuring student achievements, cultural insights, and important announcements.",
    imageUrl: "/Classroom.jpg",
  },
  {
    id: 3,
    title: "Parent-Teacher Meetings",
    href: "#",
    description:
      "Schedule regular check-ins with teachers to discuss your child's language development and cultural learning.",
    imageUrl: "/Dance.jpg",
  },
];

export default function Home() {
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
      <div className="bg-lime-100 my-12 w-screen">
        <div className="px-6 py-24 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              For Parents & Guardians.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg/8 text-gray-600">
              Join us in nuturing our children&apos;s connection to Bengali
              Langauge, culture, and heritage
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-green-300 px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-green-200 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Get Involved
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Parent and Guardian Involvement
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col items-start justify-between"
            >
              <div className="relative w-full">
                <Image
                  alt=""
                  src={post.imageUrl}
                  width={500}
                  height={500}
                  className="aspect-video w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs"></div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                    <a href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">
                    {post.description}
                  </p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <div className="text-sm/6">
                    <p className="font-semibold text-gray-900"></p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="bg-lime-100 my-12 w-screen">
          <h2 className="px-7 text-balance text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Staying Connected
          </h2>
          <div className="mx-auto px-6 mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {stayConnecteds.map((stayConnected) => (
              <article
                key={stayConnected.id}
                className="flex flex-col items-center justify-center"
              >
                <div className="relative w-full ">
                  <Image
                    alt=""
                    src={stayConnected.imageUrl}
                    width={200}
                    height={200}
                    className="aspect-video  w-50 rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                  />
                  <div className="absolute inset-0 rounded-2xl " />
                </div>
                <div className="max-w-xl">
                  <div className="mt-8 flex items-center gap-x-4 text-xs"></div>
                  <div className="group relative">
                    <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                      <a href={stayConnected.href}>
                        <span className="absolute inset-0" />
                        {stayConnected.title}
                      </a>
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">
                      {stayConnected.description}
                    </p>
                  </div>
                  <div className="relative mt-8 flex items-center gap-x-4">
                    <div className="text-sm/6">
                      <p className="font-semibold text-gray-900"></p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 py-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Curriculum & Learning
            </h2>
            <dl className="mt-12 divide-y divide-gray-900/10 ">
              {CL.map((CL) => (
                <Disclosure
                  key={CL.question}
                  as="div"
                  className="py-6 first:pt-0 last:pb-0 "
                >
                  <dt>
                    <DisclosureButton className="group flex w-full items-start justify-between text-left text-gray-900">
                      <span className="text-base/7 font-semibold">
                        {CL.question}
                      </span>
                      <span className="ml-6 flex h-7 items-center">
                        <PlusSmallIcon
                          aria-hidden="true"
                          className="size-6 group-data-[open]:hidden"
                        />
                        <MinusSmallIcon
                          aria-hidden="true"
                          className="size-6 group-[&:not([data-open])]:hidden"
                        />
                      </span>
                    </DisclosureButton>
                  </dt>
                  <DisclosurePanel as="dd" className="mt-2 pr-12">
                    <p className="text-base/7 text-gray-600 ">{CL.answer}</p>
                  </DisclosurePanel>
                </Disclosure>
              ))}
            </dl>
          </div>
        </div>
      </main>
      <footer className="content-end w-screen row-start-3 flex gap-[24px] flex-wrap items-center justify-center  bg-emerald-900">
        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Bengali Language & Cultural School
          </h5>
          <p className="font-normal text-gray-900 ">
            Cultivating a vibrant and inclusive space where Bengali language and
            culture thrive in Melbourne.
          </p>
        </a>

        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Quick Links
          </h5>
          <p className="font-normal text-gray-900 "></p>
          <Image priority src={Facebook} alt="Follow us on Twitter" />
        </a>

        <a className="block max-w-sm p-6 bg-orange-100 border border-gray-200 rounded-lg shadow-sm ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
            Contact Us
          </h5>
          <p className="font-normal text-gray-900 ">0452 624 045</p>
          <p className="font-normal text-gray-900 ">
            88 Rosebank Ave, Clayton South Vic 3169
          </p>
          <p className="font-normal text-gray-900 ">blcsmelb@gmail.com</p>
        </a>
      </footer>
    </div>
  );
}
