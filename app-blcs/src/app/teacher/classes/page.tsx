// 'use client'

// import PageHeader from "@/components/teacher/page/header";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import React, { useState } from "react";

// interface Class {
//   code: string, 
//   title: string, 
//   color: string,
//   starred: boolean
// };

// // These variables are temporary data structures that are used throughout the website.
// const classes: Class[] = [
//   { code: "CS101", title: "Intro to Computer Science", color: "bg-blue-200", starred: true },
//   { code: "MATH201", title: "Calculus I", color: "bg-red-200", starred: false },
//   { code: "ENG150", title: "English Composition", color: "bg-green-200", starred: false },
//   { code: "HIST210", title: "World History", color: "bg-yellow-200", starred: true },
//   { code: "BIO110", title: "General Biology", color: "bg-purple-200", starred: false },
//   { code: "CHEM101", title: "Intro to Chemistry", color: "bg-pink-200", starred: true },
//   { code: "PHYS200", title: "Physics I", color: "bg-indigo-200", starred: false },
//   { code: "ART105", title: "Art Appreciation", color: "bg-teal-200", starred: false },
//   { code: "PSY101", title: "Introduction to Psychology", color: "bg-orange-200", starred: true },
//   { code: "SOC102", title: "Sociology Basics", color: "bg-lime-200", starred: false },
//   { code: "ECON120", title: "Microeconomics", color: "bg-cyan-200", starred: false },
//   { code: "PHIL101", title: "Philosophy Fundamentals", color: "bg-lime-200", starred: true },
//   { code: "MUSC100", title: "Music Theory", color: "bg-rose-200", starred: false },
//   { code: "SPAN101", title: "Intro to Spanish", color: "bg-amber-200", starred: true },
//   { code: "COMP202", title: "Data Structures", color: "bg-emerald-200", starred: true },
//   { code: "STAT101", title: "Intro to Statistics", color: "bg-sky-200", starred: false }
// ];

// export default function TeacherClasses() {
//   const [classesArray, setClassesArray] = useState<Class[]>(classes)

//   return (
//     <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
//       <PageHeader title="Class List">
//         <div className="content-center relative w-full sm:w-80 lg:w-80">
//           <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
//           <input
//             type="text"
//             placeholder="Search Classes"
//             className="w-full pl-10 pr-4 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
//             onChange={(e) => {
//               setClassesArray(classes.filter((course) => course.title.toLowerCase().includes(e.target.value.toLowerCase()) == true))
//             }}
//           />
//         </div>
//       </PageHeader>
    
//       <main className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
//         {classesArray.map((item) => (
//             <a
//               key={item.code}

//               // TODO: Add a proper link to this button.
//               href="/teacher/class"
//             >
//               <div className="border border-gray-400 rounded-lg">
//                 <div className={`
//                   h-40 rounded-tl-lg rounded-tr-lg
//                   ${item.color}
//                 `}>
//                   {/* Insert class image */}
//                 </div>

//                 <div className="border-t border-gray-400 p-3">
//                     <p className="text-sm"> {item.code} </p>
//                     <h1 className="font-bold"> {item.title} </h1>
//                 </div>
//               </div>
//             </a>
//         ))}
//       </main>
//     </div>
//   );
// }

// TODO: This command is used to remove issues in the build
export const dynamic = "force-dynamic";

import SearchBar from "@/components/common/search/search-bar";
import Class from "@/interfaces/class";
import Image from "next/image"
import React from "react";

// Interfaces that are used throughout the code.
interface TeacherClassesProp {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const apiLink = process.env.EXPRESS_JS_API_LINK ?? ""

// This function fetches the classes data from Moodle through the ExpressJS API Route.
async function getClassesData(teacherId: string) {
  // This section of the code runs when there is no issues in running that piece of code.
  try {
    const response = await fetch(`${apiLink}/teacher/${teacherId}/classes`)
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
    
    return data;
  } 
  
  // This section of the code runs when there is an issue with the code.
  catch (error) {
    console.error(error);
    return [];
  }
}   

export default async function TeacherClassList(props: TeacherClassesProp) {
  const teacherId = "4";
  const classes: Class[] = await getClassesData(teacherId)
  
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
            <a
              key={item.id}

              // TODO: Need to fix this to class specific page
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
                    <h1 className="font-bold"> {item.fullname} </h1>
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
