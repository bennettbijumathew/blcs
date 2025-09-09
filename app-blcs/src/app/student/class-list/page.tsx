// TODO: Remove this once the Moodle is setup
export const dynamic = 'force-dynamic';

import PageHeader from "@/components/teacher/page/header";
import SearchBar from "@/components/teacher/page/search-bar";
import Image from 'next/image'

// Interfaces that are used throughout the code.
interface TeacherClassesProp {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

interface Class {
  id: string, 
  shortname: string, 
  displayname: string,
  courseimage: string
};

async function getData(teacherID: number) {
  const classList: Class[] = []

  const response = await fetch(`http://localhost:3001/teacher/${teacherID}/classes/`, {cache: "force-cache"})

  if (!response.ok) {
    throw new Error("Failed to fetch data")
  }

  const data = await response.json()
  
  for (let i = 0; i < data.length; i++) {		
    classList.push({
      id: data[i].id,
      shortname: data[i].shortname,
      displayname: data[i].displayname,
      courseimage: data[i].courseimage,
    })
  }

  return classList;
}

export default async function TeacherClasses(props: TeacherClassesProp) {
  // TODO: Add proper authentication for teachers and their roles
  const teacherID = 4;

  const classes: Class[] = await getData(teacherID);
  const query: string = (await props.searchParams).query?.toString() || '';

  const searchData = () => {
    if (!query) {
      return classes;
    }
    
    return classes.filter((item) => item.shortname.toLowerCase().includes(query) || item.displayname.toLowerCase().includes(query));
  }

  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
      <PageHeader title="Class List">
        <SearchBar placeholder="Search for Classes"/> 
      </PageHeader>
    
      {
        searchData().length > 0
        ?
        <main className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {searchData().map((item) => (
            <a
              key={item.id}
              href="/teacher/class"
            >
              <div>
                <Image 
                  src={item.courseimage} 
                  alt={`Class Image for ${item.shortname}`} 
                  width={100} height={100} 
                  className="border border-gray-400 rounded-t-lg h-40 w-full object-cover"
                />

                <div className="border-t-0 border border-gray-400 rounded-b-lg p-3">
                    <p className="text-sm"> {item.shortname} </p>
                    <h1 className="font-bold"> {item.displayname} </h1>
                </div>
              </div>
            </a>
          ))}
        </main>
        :
        <div className="border rounded-lg border-gray-400 flex-1 text-center flex flex-col justify-center align-middle">
          <h1 className="font-bold text-2xl">Classes not found</h1>
          <p>To find a class, try a different query or restart the page.</p>
        </div>
      }
    </div>
  );
}
