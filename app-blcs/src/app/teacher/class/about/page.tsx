import PageHeader from "@/components/teacher/page/header";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { cookies } from "next/headers";
import Link from "next/link";

const apiLink = process.env.EXPRESS_JS_API_LINK ?? "http://localhost:3000"

async function getClassDetails(classId: string) {
  const response = await fetch(`${apiLink}/class/${classId}/about`, {"cache": "no-store"})
  
  if (!response.ok) {
    console.error('API Error:', response.status, response.statusText);
    throw new Error(`Failed to fetch class details: ${response.status}`);
  }

  const data = await response.json()

  return {
    // This formats the data to be array of strings rather than an array of objects.
    aboutInfo: data[0].aboutInfo.map((item: string) => item),
    ID: data[0].id,
    METADATA: data[0].METADATA,
    title: data[0].title,
  }
}

export default async function ClassAbout() {
  // Gets the class id from the cookies
  const cookieStore = await cookies()
  const classId = cookieStore.get('currentClassId')?.value || ''

  // Gets the class details using the class ID
  const content = await getClassDetails(classId)
  
  return (
    <section className="flex flex-1 flex-col gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title={content.title}/>

      {/* Content Area */}
      <main className="flex flex-col flex-1 border border-gray-400 rounded-lg p-4">        
        {/* Loops through the about info of the class */}
        {content.aboutInfo.map((item: string, index: number) => {
          if (item == "") {
            return <p key={index} className="mb-5"> </p>
          }

          return (
            <p key={index}> {item} </p>
          ) 
        })}
      </main>

      {/* Edit/Delete Buttons */}
      <div className="flex justify-center gap-4">
        <Link
          href="/teacher/class/about/edit"
          className="flex items-center gap-2 px-6 py-2 bg-transparent text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          <PencilSquareIcon className="size-5" />
          Edit
        </Link>
      </div>
    </section>
  )
}
