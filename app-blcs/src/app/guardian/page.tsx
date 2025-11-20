import Image from "next/image";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { cookies } from "next/headers";

const apiLink = process.env.EXPRESS_JS_API_LINK || "";

const CL = [
  {
    question: "Age-Appropriate Learning Approach",
    answer:
      "Our curriculum is tailored to different age groups, ensuring children engage with language and cultural concepts appropriate to their developmental stage, fostering confidence and enthusiasm in learning.",
  },
  {
    question: "Bengali Language Instruction",
    answer:
      "Children are guided through structured Bengali language lessons that match their cognitive level, helping them build foundational speaking, reading, and writing skills in a supportive, engaging environment.",
  },
  {
    question: "Cultural Integration",
    answer:
      "We incorporate Bengali traditions, music, festivals, and values into lessons to give children a meaningful connection to their heritage, building cultural pride alongside language fluency.",
  },
];


const posts = [
  {
    id: 1,
    title: "Cultural Events",
    href: "#",
    description:
      "Help organize and participate in our vibrant cultural celebrations",
    imageUrl: "/PohelaBoishakh.jpg",
  },
  {
    id: 2,
    title: "Class Room Support",
    href: "#",
    description: "Share your skills by volunteering as a teaching assistant",
    imageUrl: "/Classroom.jpg",
  },
  {
    id: 3,
    title: "Community Outreach",
    href: "#",
    description:
      "Represent our school at multicultural festivals and community events",
    imageUrl: "/Dance.jpg",
  },
];

const stayConnecteds = [
  {
    id: 1,
    title: "Parent Portal",
    href: "#",
    description: "Access your child's progress reports",
    imageUrl: "/phone.png",
  },
  {
    id: 2,
    title: "Newsletter",
    href: "#",
    description: "Receive our monthly newsletter",
    imageUrl: "/mail.png",
  },
  {
    id: 3,
    title: "Parent-Teacher Meetings",
    href: "#",
    description: "Schedule regular check-ins with teachers",
    imageUrl: "/calender.png",
  },
];

async function getUser() {
  try {
    const cookieStore = await cookies();

    // Gets the user details from the Cognito Token stored in the cookies
    const response = await fetch(`${apiLink}/session/getUserDetails`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
        ContentType: "application/json"
      },
      credentials: "include",
      cache: "force-cache"
    })

    const data = await response.json()

    return {
      firstName: data.firstName,
      lastName: data.lastName
    }
  } 
  catch (error) {
    console.error(error)
    return null
  }
}

export default async function Home() {
	const user = await getUser()


  return (
    <div className="flex flex-col content-end justify-items-center min-h-screen">
      <div className="bg-lime-100 my-12">
        <div className="px-6 py-24 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-2xl text-center py-4">
            <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              {user != null
                ? `Welcome, ${user.firstName} ${user.lastName}`
                : null}
            </h1>

            <h2 className="text-2xl mt-8 font-semibold tracking-tight text-gray-900">
              For Parents & Guardians.
            </h2>
            <p className="mx-auto max-w-xl text-lg text-gray-600">
              Join us in nurturing our children&apos;s connection to Bengali
              Language, culture, and heritage
            </p>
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
      <main className="flex flex-col content-end justify-items-center min-h-screen">
        <div className="bg-lime-100 my-12">
          <h2 className="px-7 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl text-center pt-10">
            Staying Connected
          </h2>
          <div className="mx-auto px-6 my-12 grid max-w-2xl grid-cols-1 gap-10 lg:max-w-none lg:grid-cols-3">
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
                <h3 className="text-lg font-semibold text-gray-900 text-center">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 text-center">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Curriculum Section */}
        <div className="mx-auto max-w-5xl px-6 py-6 sm:py-8 lg:px-8 w-full">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Curriculum & Learning
            </h2>
            <dl className="mt-12 divide-y divide-gray-900/10">
              {CL.map((item) => (
                <Disclosure
                  key={item.question}
                  as="div"
                  className="py-6  w-full"
                >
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
                  <DisclosurePanel as="dd" className="mt-2 ">
                    <p className="text-base text-gray-600">{item.answer}</p>
                  </DisclosurePanel>
                </Disclosure>
              ))}
            </dl>
          </div>
        </div>
        <div className="mx-auto">
          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl text-center">
            Where are we located?
          </h2>
          <p className="mt-5 text-center">
            {" "}
            located at 88 Rosebank Ave, Clayton South VIC 3169
          </p>
          <a
            href="https://maps.app.goo.gl/Sy3ReGKLGh4V499o9"
            className="-m-1.5 p-1.5 "
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              alt={"Map"}
              src={"/map.png"}
              width={550}
              height={450}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 150px"
              className="mb-4 rounded-xl object-cover shadow-xl "
            />
          </a>
        </div>
      </main>
    </div>
  );
}
