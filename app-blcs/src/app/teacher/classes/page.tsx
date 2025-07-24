'use client'

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";

interface Class {
  code: string, 
  title: string, 
  color: string,
  starred: boolean
};

// These variables are temporary data structures that are used throughout the website.
const classes: Class[] = [
  { code: "CS101", title: "Intro to Computer Science", color: "bg-blue-200", starred: true },
  { code: "MATH201", title: "Calculus I", color: "bg-red-200", starred: false },
  { code: "ENG150", title: "English Composition", color: "bg-green-200", starred: false },
  { code: "HIST210", title: "World History", color: "bg-yellow-200", starred: true },
  { code: "BIO110", title: "General Biology", color: "bg-purple-200", starred: false },
  { code: "CHEM101", title: "Intro to Chemistry", color: "bg-pink-200", starred: true },
  { code: "PHYS200", title: "Physics I", color: "bg-indigo-200", starred: false },
  { code: "ART105", title: "Art Appreciation", color: "bg-teal-200", starred: false },
  { code: "PSY101", title: "Introduction to Psychology", color: "bg-orange-200", starred: true },
  { code: "SOC102", title: "Sociology Basics", color: "bg-lime-200", starred: false },
  { code: "ECON120", title: "Microeconomics", color: "bg-cyan-200", starred: false },
  { code: "PHIL101", title: "Philosophy Fundamentals", color: "bg-lime-200", starred: true },
  { code: "MUSC100", title: "Music Theory", color: "bg-rose-200", starred: false },
  { code: "SPAN101", title: "Intro to Spanish", color: "bg-amber-200", starred: true },
  { code: "COMP202", title: "Data Structures", color: "bg-emerald-200", starred: true },
  { code: "STAT101", title: "Intro to Statistics", color: "bg-sky-200", starred: false }
];

export default function TeacherClasses() {
  const [classesArray, setClassesArray] = useState<Class[]>(classes)

  // Variables for the search input. 
  const [searchInput, setSearchInput] = useState<string>('')

  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
      <section className="flex flex-col sm:flex-row lg:flex-row justify-between h-fit sm:h-20 lg:h-24 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
        <h1 className="text-lg font-bold content-center pb-2 sm:pb-0 lg:pb-0"> 
            Class List
        </h1>

        <div className="content-center relative w-full sm:w-80 lg:w-80">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Classes"
            className="w-full pl-10 pr-4 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
            onChange={(e) => {
              // Sets the search input and changes the classes array to find similar classes to the search input. 
              setSearchInput(e.target.value)
              setClassesArray(classes.filter((course) => course.title.toLowerCase().includes(e.target.value.toLowerCase()) == true))
            }}
          />
        </div>
			</section>
    
      <main className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {classesArray.map((item) => (
            <a
              key={item.code}
              href="/student/classes"
            >
              <div className="border border-gray-400 rounded-lg">
                <div className={`
                  h-40 rounded-tl-lg rounded-tr-lg
                  ${item.color}
                `}>
                  {/* Insert class image */}
                </div>

                <div className="border-t border-gray-400 p-3">
                    <p className="text-sm"> {item.code} </p>
                    <h1 className="font-bold"> {item.title} </h1>
                </div>
              </div>
            </a>
        ))}
      </main>
    </div>
  );
}
