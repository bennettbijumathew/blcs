import PageHeader from "@/components/teacher/page/header";
import { cookies } from "next/headers";

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

async function getClassDetails(classId: string) {
  const response = await fetch(`${apiLink}/class/${classId}/about`, {"cache": "no-store"})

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
    </section>
  )
}
