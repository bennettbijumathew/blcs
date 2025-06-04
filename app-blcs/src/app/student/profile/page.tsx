'use client' 

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

import {
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// This is used to register the things needed to run the charts.
ChartJS.register(ArcElement, Tooltip, Legend);

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// These variables are temporary data structures that are used throughout the website.
const student = {
	name: 'Cameron Wolley',
	email: 'camwol@gmail.com',
	yearLevel: 4,
	gender: 'Male',
	age: '15 years, 5 months',
	dateOfBirth: '23/04/2010',
    allergens: 'Peanuts, Dust',
    conditions: 'Asthma, Eczema'
}

const emergencyContact =  [
    {name: 'Leannne Woolley', phoneNumber: '0433687213'},
    {name: 'Christopher Woolley', phoneNumber: '0491821332'}
]

const behaviour = [
    {type: 'Detentions', amount: 3, color: 'rgba(255, 99, 132, 0.7)', altColor: 'rgba(255, 99, 132, 0.8)'},
    {type: 'Incidents', amount: 2, color: 'rgba(255, 206, 86, 0.7)', altColor: 'rgba(255, 206, 86, 0.8)'},
    {type: 'Suspensions', amount: 1, color: 'rgba(255, 159, 64, 0.7)', altColor: 'rgba(255, 159, 64, 0.8)'}
]

const academicProgress = [
	{name: "Overall Progress", result: 85},
	{name: "Reading", result: 95},
	{name: "Writing", result: 55},
	{name: "Speaking", result: 65}
]

const attendances = [
	{month: "January", rate: 25},
	{month: "February", rate: 70},
	{month: "March", rate: 80},
	{month: "April", rate: 90},
	{month: "May", rate: 97},
	{month: "June", rate: 95},
]

export default function Profile() {
	return (
		<div className="h-auto m-3 sm:m-4 lg:m-5">
            <div className="flex flex-col sm:flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
                <div className="flex flex-col flex-1">
                    {/* Information Overview */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-full pb-4">
                            <div className="content-center">
                                <h2 className="text-lg font-bold"> {student.name} </h2>
                                <p className="text-sm"> Email: {student.email} </p>
                                <p className="text-sm"> Year Level: {student.yearLevel} </p>
                            </div>

                            <div className="h-16 w-16 rounded-sm bg-gray-400"> </div>
                        </div>
                        
                        <div className="mb-4 border-b-2 border-gray-500 w-full pb-4">
                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Gender </h1>
                                <p> {student.gender} </p>
                            </div>                            

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Age </h1>
                                <p> {student.age} </p>
                            </div>

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Date of Birth </h1>
                                <p> {student.dateOfBirth} </p>
                            </div>
                        </div>

                        <div>
                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Allergens </h1>
                                <p> {student.allergens} </p>
                            </div>                            

                            <div className="pb-2 pt-2">
                                <h1 className="font-semibold"> Conditions </h1>
                                <p> {student.conditions} </p>
                            </div>
                        </div>
                    </section>  

                    {/* Emergency Contacts */}
                    <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5 mb-3 sm:mb-4 lg:mb-0">
                        <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Emergency Contacts </h2>
                        </div>

                        <div className="flex flex-col">
                            {emergencyContact.map((contact) => (
                                <div className="pb-2 pt-2" key={contact.name}>
                                    <h1 className="font-semibold"> {contact.name} </h1>
                                    <p> {contact.phoneNumber} </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>                

                <div className="flex flex-col flex-1">
                    {/* Behaviour */}
                    <section className="h-full flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mb-3 sm:mb-4 lg:mb-0">
                        <div className="border-b-2 pb-2 mb-2 border-gray-500 w-full">
                            <h2 className="text-lg font-bold"> Behaviour </h2>
                        </div>

                        <div className="flex justify-between mb-4 p-4">
                            {behaviour.map((item) => (
                                <div className="flex-1 text-center" key={item.type}>
                                    <h3 className="font-bold"> {item.type} </h3>
                                    <p> {item.amount} </p>
                                </div>
                            ))}
                        </div>
                            
                        <div className="h-95 flex justify-center">
                            <Pie data={{
                                labels: behaviour.map((item) => item.type),
                                datasets: [{
                                    data: behaviour.map((item) => item.amount),
                                    backgroundColor: behaviour.map((item) => item.color),
                                    borderColor: behaviour.map((item) => item.altColor),
                                }],
                            }} />
                        </div>
                    </section>                    
                </div>

                <div className="flex flex-col flex-1">
                    {/* Academic Progress */}
                    <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4">
                        <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Academic Progress </h2>
                        </div>

                        <div className="flex flex-col content-center">					
                            {academicProgress.map((item) => (
                                <div key={item.name} className="flex-1 mb-2">
                                    <div className="flex justify-between content-center pt-2 pb-2">
                                        <h3> {item.name} </h3>
                                        <p className="flex font-semibold"> {item.result}% </p> 
                                    </div>

                                    <div>
                                        <div className="flex rounded-md bg-gray-400"> 
                                            <div className="w-85/100 relative h-5 rounded-md bg-emerald-700"> </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>                    

                    {/* Attendance */}
                    <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5">
                        <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
                            <h2 className="text-lg font-bold"> Attendance </h2>
                        </div>

                        <div className='h-full w-full flex justify-center'>
                            <Bar 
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
                                    labels: attendances.map((item) => item.month),
                                    datasets: [{
                                        data: attendances.map((item) => item.rate),
                                        backgroundColor: 'rgba(0, 122, 85, 1)',
                                    }],
                                }}
                            />
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}