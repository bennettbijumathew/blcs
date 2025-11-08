import Image from "next/image";
import HomeHero from "../../../public/home-hero-img.jpg"
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { 
  AcademicCapIcon, 
  UserGroupIcon, 
  SparklesIcon,
} from "@heroicons/react/24/outline";

const curriculumItems = [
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

const features = [
  {
    name: "Expert Teachers",
    description: "Native Bengali speakers with teaching qualifications and passion for cultural education",
    icon: AcademicCapIcon,
  },
  {
    name: "Small Class Sizes",
    description: "Individual attention with maximum 15 students per class for personalized learning",
    icon: UserGroupIcon,
  },
  {
    name: "Cultural Immersion",
    description: "Regular festivals, music, dance, and cultural activities throughout the year",
    icon: SparklesIcon,
  },
];

const involvementOptions = [
  {
    id: 1,
    title: "Cultural Events",
    href: "#contact",
    description:
      "Help organize and participate in our vibrant cultural celebrations",
    imageUrl: "/PohelaBoishakh.jpg",
  },
  {
    id: 2,
    title: "Class Room Support",
    href: "#contact",
    description: "Share your skills by volunteering as a teaching assistant",
    imageUrl: "/Classroom.jpg",
  },
  {
    id: 3,
    title: "Community Outreach",
    href: "#contact",
    description:
      "Represent our school at multicultural festivals and community events",
    imageUrl: "/Dance.jpg",
  },
];

const testimonials = [
  {
    content: "At blcsmelb.org, our children are not just learning Bangla; they're embracing Bangladeshi culture wholeheartedly. The platform offers a comprehensive learning experience, blending language lessons with cultural immersion seamlessly. With passionate teachers and a supportive community, our kids have not only grasped the language intricacies but also formed lasting bonds. blcsmelb.org isn't just a language school; it's a nurturing space fostering pride, friendships, and a deep understanding of Bangladeshi heritage. We highly recommend it to any parent wanting to enrich their child's cultural journey.",
    author: "Mona Khan",
    role: "Parent",
  },
  {
    content: "At blcsmelb.org, our children aren't simply acquiring Bangla skills; they're fully immersing themselves in Bangladeshi culture. The platform delivers a holistic educational journey, seamlessly integrating language instruction with cultural exploration. With dedicated educators and a tight-knit community, our kids have not only mastered the language nuances but have also forged enduring connections. blcsmelb.org isn't just an educational institution; it's a nurturing haven that cultivates a sense of pride, camaraderie, and a profound appreciation for Bangladeshi heritage. We enthusiastically endorse it to any parent seeking to enrich their child's cultural odyssey.",
    author: "Rina Pal",
    role: "Parent",
  },
  {
    content: "At blcsmelb.org, our children aren't merely learning Bangla; they're immersing themselves in the vibrant tapestry of Bangladeshi culture. This platform offers more than just language lessons; it provides a rich, immersive experience that seamlessly integrates language acquisition with cultural exploration. With passionate instructors and a supportive community, our kids have not only honed their language skills but have also formed deep and lasting connections. blcsmelb.org is more than just a language school; it's a nurturing environment that fosters pride, camaraderie, and a profound understanding of Bangladeshi heritage. We wholeheartedly recommend it to any parent seeking to enrich their child's cultural journey.",
    author: "Orjun",
    role: "Guardian",
  },
];

const stats = [
  { value: "100+", label: "Active Students" },
  { value: "25+", label: "Dedicated Teachers" },
  { value: "100%", label: "Community Satisfaction" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-lime-50 to-emerald-100 overflow-hidden">
        {/* Hero Image with Blurred Edges */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            <Image
              src={HomeHero}
              alt="BLCS Community"
              fill
              className="object-cover"
              priority
            />
            {/* Gradient overlay for blurred edges effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/65 via-lime-50/40 to-emerald-100/65"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/70 via-transparent to-emerald-50/70"></div>
          </div>
        </div>
        
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
              <SparklesIcon className="mr-2 h-5 w-5" />
              Enrolling Now for 2025
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl mb-6">
              Preserve Heritage,
              <span className="text-emerald-700"> Empower Futures</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 font-bold  text-gray-700">
              Melbourne&apos;s premier Bengali language and cultural school, nurturing the next generation&apos;s connection to their roots.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#enroll"
                className="rounded-lg bg-emerald-700 px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-emerald-600 transition-all hover:scale-105"
              >
                Enroll Your Child
              </a>
              <a
                href="/login"
                className="rounded-lg bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-md hover:shadow-lg transition-all border-2 border-emerald-200"
              >
                User Login →
              </a>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center">
              <a
                  href="#about"
                  className="text-base font-semibold text-gray-700 hover:text-emerald-700 transition-colors"
                >
                  Learn more ↓
                </a>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative bg-white/80 backdrop-blur-sm border-t border-gray-200">
          <div className="mx-auto max-w-7xl px-6 py-12">
            <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <dt className="text-4xl font-bold text-emerald-700">{stat.value}</dt>
                  <dd className="mt-2 text-sm text-gray-600">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Why Choose BLCS */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-semibold text-emerald-700">Why Choose BLCS</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Excellence in Bengali Education
            </p>
            <p className="mt-6 text-lg text-gray-600">
              We combine rigorous language instruction with rich cultural experiences
            </p>
          </div>
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.name} className="relative group">
                  <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 hover:bg-emerald-50 transition-all duration-300 hover:shadow-lg">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 group-hover:bg-emerald-200 transition-colors">
                      <feature.icon className="h-8 w-8 text-emerald-700" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-gray-900">
                      {feature.name}
                    </h3>
                    <p className="mt-4 text-base text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section*/}
      <section id="about" className="bg-emerald-900 text-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-base font-semibold text-lime-300">Our Story</h2>
              <p className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                Building Community Through Language
              </p>
              <p className="mt-6 text-lg text-emerald-100 leading-relaxed">
                Founded by passionate community members, BLCS has grown into Melbourne&apos;s leading institution for Bengali language and cultural education. We serve over 200 families, offering comprehensive programs from preschool to secondary school levels.
              </p>
              <p className="mt-4 text-lg text-emerald-100 leading-relaxed">
                Our mission extends beyond language learning - we create a vibrant community where children develop pride in their heritage while thriving in multicultural Australia.
              </p>
              <div className="mt-8">
                <a
                  href="#enroll"
                  className="inline-flex items-center rounded-lg bg-lime-400 px-6 py-3 text-base font-semibold text-emerald-900 hover:bg-lime-300 transition-all"
                >
                  Join Our Community
                  <span aria-hidden="true" className="ml-2">→</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-emerald-800 overflow-hidden shadow-2xl">
                <Image
                  src="/PohelaBoishakh.jpg"
                  alt="BLCS Community Event"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section
        id="curriculum"
        className="bg-gray-50 py-24"
      >
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-base font-semibold text-emerald-700">Our Approach</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Curriculum & Learning
            </p>
            <p className="mt-4 text-lg text-gray-600">
              Structured, engaging, and culturally rich education for all ages
            </p>
          </div>
          <dl className="mt-12 space-y-4">
            {curriculumItems.map((item) => (
              <Disclosure key={item.question} as="div" className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <dt>
                  <DisclosureButton className="group flex w-full justify-between text-left px-6 py-5 hover:bg-gray-50 transition-colors">
                    <span className="text-lg font-semibold text-gray-900">
                      {item.question}
                    </span>
                    <span className="ml-6 flex h-7 items-center">
                      <PlusIcon className="h-6 w-6 text-emerald-700 group-data-[open]:hidden" />
                      <MinusIcon className="h-6 w-6 text-emerald-700 hidden group-data-[open]:block" />
                    </span>
                  </DisclosureButton>
                </dt>
                <DisclosurePanel as="dd" className="px-6 pb-5">
                  <p className="text-base text-gray-600 leading-relaxed">{item.answer}</p>
                </DisclosurePanel>
              </Disclosure>
            ))}
          </dl>
        </div>
      </section>

      {/* Testimonials*/}
      <section className="bg-lime-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-emerald-700">Testimonials</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              What Parents Say
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">{testimonial.content}</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-semibold text-emerald-700">Community</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Get Involved
            </p>
            <p className="mt-6 text-lg text-gray-600">
              Join us in nurturing our children&apos;s connection to Bengali language, culture, and heritage
            </p>
          </div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {involvementOptions.map((option) => (
              <article
                key={option.id}
                className="group flex flex-col overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    alt={option.title}
                    src={option.imageUrl}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-1 flex-col bg-white p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {option.title}
                  </h3>
                  <p className="text-base text-gray-600 mb-4 flex-1">
                    {option.description}
                  </p>
                  <a
                    href={option.href}
                    className="inline-flex items-center text-emerald-700 font-semibold hover:text-emerald-600"
                  >
                    Learn more
                    <span aria-hidden="true" className="ml-2">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="enroll" className="bg-gradient-to-r from-emerald-700 to-emerald-900 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white sm:text-5xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-emerald-100 mb-10">
            Enroll your child today and join our thriving community of Bengali families in Melbourne
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="rounded-lg bg-lime-400 px-8 py-4 text-base font-semibold text-emerald-900 hover:bg-lime-300 transition-all shadow-lg"
            >
              Contact Us to Enroll
            </a>
            <a
              href="/login"
              className="rounded-lg bg-white px-8 py-4 text-base font-semibold text-emerald-700 hover:bg-gray-100 transition-all shadow-lg"
            >
              Access User Login
            </a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="contact" className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-base font-semibold text-emerald-700">Visit Us</h2>
              <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
                Find Us in Clayton South
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-emerald-700" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900">Address</p>
                    <p className="mt-1 text-base text-gray-600">88 Rosebank Ave, Clayton South VIC 3169</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-emerald-700" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900">Phone</p>
                    <p className="mt-1 text-base text-gray-600">0452 624 045</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-emerald-700" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900">Email</p>
                    <p className="mt-1 text-base text-gray-600">blcsmelb@gmail.com</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a
                  href="https://maps.app.goo.gl/Sy3ReGKLGh4V499o9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg bg-emerald-700 px-6 py-3 text-base font-semibold text-white hover:bg-emerald-600 transition-all"
                >
                  Get Directions
                  <span aria-hidden="true" className="ml-2">→</span>
                </a>
              </div>
            </div>
            <div>
              <a
                href="https://maps.app.goo.gl/Sy3ReGKLGh4V499o9"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Image
                  alt="BLCS Location Map"
                  src="/map.png"
                  width={600}
                  height={500}
                  className="rounded-2xl object-cover shadow-xl hover:shadow-2xl transition-shadow w-full"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}