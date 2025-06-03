'use client'

import { AcademicCapIcon, InboxIcon, UserCircleIcon, CalendarDaysIcon, FilmIcon, MapIcon } from "@heroicons/react/24/solid"
import { useState } from "react"

// These variables are temporary data structures that are used throughout the website.
const currentDate = 'Wednesday, 20 May 2025'

const student = {
	name: 'Cameron Wolley'
}

export default function StudentHomePage() {
  return (
    <div className="flex flex-col flex-1 m-3 sm:m-4 lg:m-5">
		<section className="flex items-center min-h-fit sm:min-h-20 lg:min-h-22 mb-3 sm:mb-4 lg:mb-5 p-4 border border-gray-400 rounded-lg">
			<h1 className="flex-1 text-left font-bold">
				Welcome, {student.name}
			</h1>
			<p className="flex-1 text-right">
				{currentDate}
			</p>
		</section>

		<section className="flex flex-1 gap-x-3 md:gap-x-4 lg:gap-x-5">
			{/* Link Sections */}
			<main className="flex-1 p-4 border border-gray-400 rounded-lg">
				<div className="h-fit mb-4 pb-2 border-b-2 border-gray-500">
					<h1 className="font-bold text-lg"> 
						Links 
					</h1>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 grid-rows-1 sm:grid-rows-3 lg:grid-rows-3 h-9/10 mt-4 gap-5">
					{/* Link Buttons - For each link of the website, a button is shown on the page. */}
					<a
						href="https://blcsmelb.org/"
						className="h-full font-semibold"
					>
						<div className="flex items-center h-full border border-gray-400 p-4 rounded-md hover:bg-gray-100">
							<div className="flex-1"> 
								<MapIcon className="size-8 sm:size-9 lg:size-10"/>			
							</div>

							<div className="flex-1 text-right"> 
								<p>
									BLCS Website
								</p>
							</div>
						</div>
					</a>
				</div>
			</main>

			<article className="flex-1 p-4 border border-gray-400 rounded-lg">
				{/* Sidebar or detail */}
			</article>
		</section>

    </div>
  );
}
