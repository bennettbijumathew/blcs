// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import ClassTile from "@/components/common/class/class-tile";
import SearchBar from "@/components/common/search/search-bar";
import Class from "@/interfaces/class";
import { cookies } from 'next/headers'
import Image from "next/image"
import React from "react";
import { cookies } from "next/headers";

// Interfaces that are used throughout the code.
interface StudentClassesProp {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// This function fetches the classes data from Moodle through the ExpressJS API Route.
async function getClassesData(studentId: string) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const response = await fetch(`${apiLink}/student/${studentId}/classes`, {cache: "force-cache"})
    const data = await response.json()
    const classList: Class[] = []

    for (let i = 0; i < data.length; i++) {      
      classList.push({
        id: data[i].id, 
        shortname: data[i].shortname, 
        fullname: data[i].fullname, 
        courseimage: data[i].courseimage, 
      })
    }
    
    return classList;
  } 
  
  // This section of the code runs when there is an issue with the code.
  catch (error) {
    console.error(error);
    return [];
  }
}   

export default async function StudentClassList(props: StudentClassesProp) {
  const cookieStore = await cookies()
  const studentId = cookieStore.get('moodleId')?.value || ''
  const classes: Class[] = await getClassesData(studentId)
  
  // Gets the query from the link. This is managed by NextJS
  const query: string = (await props.searchParams).query?.toString() || '';

  const searchData = () => {
    if (!query) {
      return classes;
    }
    
    // Returns classes that have names that are similar to the query.
    return classes.filter((item) => item.shortname.toLowerCase().includes(query) || item.fullname.toLowerCase().includes(query));
  }
  
  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
      <section className="flex flex-col sm:flex-row lg:flex-row justify-between h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
        <h1 className="text-lg font-bold content-center pb-2 sm:pb-0 lg:pb-0"> 
          Class List
        </h1>

        <SearchBar placeholder={"Search for Classes"}/>
      </section>
    
      {
        searchData().length > 0
        ?
        <main className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {searchData().map((item) => (
            <ClassTile
              key={item.id}
              href="/student/classes"
              classId={item.id}
              title={item.fullname}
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
                    <h1 className="font-bold"> {item.fullname} </h1>
                </div>
              </div>
            </ClassTile>
          ))}
        </main>
        :
        <div className="border rounded-lg border-gray-400 flex-1 text-center flex flex-col justify-center align-middle">
          <h1 className="font-bold text-2xl">Classes not found</h1>
          <p>To find a class, try a different query or check Moodle.</p>
        </div>
      }
    </div>
  );
}

