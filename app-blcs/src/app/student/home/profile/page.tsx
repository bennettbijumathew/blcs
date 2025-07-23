'use client'

import Link from "next/link"
import { Chart, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';

// This is used to register the things needed to run the charts.
Chart.register(CategoryScale, LinearScale, BarElement);

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley',
	email: 'camwol@gmail.com',
	yearLevel: 4,
	gender: 'Male',
	age: '15 years, 5 months',
	dateOfBirth: '23/04/2010'
}

const academicProgress = [
	{name: "Overall Progress", result: 85},
	{name: "Reading", result: 95},
	{name: "Writing", result: 55},
	{name: "Speaking", result: 65}
]

// This is the profile component for the school homepage.
// This component will be placed in the homepage layout once the user accesses the page link.
export default function HomeProfileView() {
	return (
		<>
            <div className="flex justify-between h-fit mb-5 pb-3 border-b-2 border-gray-500">
				<h1 className="font-bold text-lg"> 
					Profile
				</h1>

				<Link 
					href="/student/profile" 
					className="flex border border-gray-300 pl-2 pr-2 rounded-sm hover:bg-gray-100 transition-colors"
				>
                    <p className="text-sm self-center select-none"> View More </p>
				</Link>
			</div>

            {/* Student Information */}
            <div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md">
                <div className="content-center">
                    <h2 className="text-lg font-bold"> 
                        {student.name} 
                    </h2>

                    <p className="text-sm"> 
                        Email: {student.email} 
                    </p>

                    <p className="text-sm"> 
                        Year Level: {student.yearLevel} 
                    </p>
                </div>

                <div className="h-16 w-16 rounded-sm bg-gray-400"> </div>
            </div>

            {/* Extra Student Information */}
            <div className="flex justify-between mb-4 p-4 border border-gray-400 rounded-md">
                <div className="flex-1 text-center">
                    <h3 className="font-bold">
                        Gender: 
                    </h3>

                    <p> 
                        {student.gender} 
                    </p>
                </div>

                <div className="flex-1 text-center">
                    <h3 className="font-bold">
                        Age: 
                    </h3>

                    <p> 
                        {student.age} 
                    </p>
                </div>

                <div className="flex-1 text-center">
                    <h3 className="font-bold">
                        Date of Birth: 
                    </h3>

                    <p> 
                        {student.dateOfBirth} 
                    </p>
                </div>
            </div>

            {/* Progress Bars */}
            <div className="flex flex-col flex-1 content-center p-4 border border-gray-400 rounded-md">					
                <h3 className="font-bold pb-1 text-center">Academic Progress</h3>

                <div className="overflow-hidden h-100 md:h-40 lg:h-40 w-full flex-grow flex justify-center">
                    <Bar 
                        className="h-40"
                        options={{
                            plugins: {
                                legend: {
                                    display: false
                                },
                                title: {
                                    display: false,
                                },
                            },
                        }}
                        data={{
                            labels: academicProgress.map((item) => item.name),
                            datasets: [{
                                data: academicProgress.map((item) => item.result),
                                backgroundColor: 'rgba(0, 122, 85, 1)',
                            }],
                        }}
                    />
                </div>
            </div>            
		</>
	)
}