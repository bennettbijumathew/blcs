'use client'

import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const guardian = {
  name: 'Leanne Woolley',
  email: 'leanne.woolley@gmail.com',
  relationship: 'Mother',
  primaryContact: 'Yes',
  phoneNumber: '0433687213',
  address: '45 Melbourne Street, Clayton VIC 3168',
  occupation: 'Teacher',
  emergencyContact: 'Christopher Woolley (0491821332)'
}

const linkedStudents = [
  { name: 'Cameron Wolley', yearLevel: 4, relationship: 'Son' },
  { name: 'Emma Wolley', yearLevel: 2, relationship: 'Daughter' }
]

const involvement = [
  { type: 'Events Attended', amount: 8, color: 'rgba(16, 185, 129, 0.7)', altColor: 'rgba(16, 185, 129, 0.8)' },
  { type: 'Volunteer Hours', amount: 12, color: 'rgba(59, 130, 246, 0.7)', altColor: 'rgba(59, 130, 246, 0.8)' },
  { type: 'Meetings', amount: 5, color: 'rgba(168, 85, 247, 0.7)', altColor: 'rgba(168, 85, 247, 0.8)' }
]

const communicationLog = [
  { type: "Messages Sent", count: 24 },
  { type: "Portal Logins", count: 45 },
  { type: "Forms Submitted", count: 8 },
  { type: "Newsletters Read", count: 12 }
]

const eventParticipation = [
  { month: "January", events: 1 },
  { month: "February", events: 2 },
  { month: "March", events: 1 },
  { month: "April", events: 2 },
  { month: "May", events: 1 },
  { month: "June", events: 1 },
]

export default function GuardianProfile() {
  return (
    <div className="h-auto m-3 sm:m-4 lg:m-5">
      <div className="flex flex-col sm:flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        <div className="flex flex-col flex-1">
          {/* Information Overview */}
          <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
            <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-full pb-4">
              <div className="content-center">
                <h2 className="text-lg font-bold">{guardian.name}</h2>
                <p className="text-sm">Email: {guardian.email}</p>
                <p className="text-sm">Phone: {guardian.phoneNumber}</p>
              </div>
              <div className="h-16 w-16 rounded-sm bg-gray-400"></div>
            </div>

            <div className="mb-4 border-b-2 border-gray-500 w-full pb-4">
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Relationship</h1>
                <p>{guardian.relationship}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Primary Contact</h1>
                <p>{guardian.primaryContact}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Occupation</h1>
                <p>{guardian.occupation}</p>
              </div>
            </div>

            <div>
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Address</h1>
                <p>{guardian.address}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Secondary Contact</h1>
                <p>{guardian.emergencyContact}</p>
              </div>
            </div>
          </section>

          {/* Linked Students */}
          <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Linked Students</h2>
            </div>

            <div className="flex flex-col">
              {linkedStudents.map((student) => (
                <div className="pb-2 pt-2 border-b border-gray-300 last:border-b-0" key={student.name}>
                  <h1 className="font-semibold">{student.name}</h1>
                  <p className="text-sm">Year {student.yearLevel} - {student.relationship}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col flex-1">
          {/* Involvement */}
          <section className="h-full flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 w-full">
              <h2 className="text-lg font-bold">Community Involvement</h2>
            </div>

            <div className="flex justify-between mb-4 p-4">
              {involvement.map((item) => (
                <div className="flex-1 text-center" key={item.type}>
                  <h3 className="font-bold text-sm">{item.type}</h3>
                  <p className="text-xl">{item.amount}</p>
                </div>
              ))}
            </div>

            <div className="h-95 flex justify-center">
              <Pie 
                data={{
                  datasets: [{
                    data: involvement.map((item) => item.amount),
                    backgroundColor: involvement.map((item) => item.color),
                    borderColor: involvement.map((item) => item.altColor),
                  }],
                }} 
              />
            </div>
          </section>
        </div>

        <div className="flex flex-col flex-1">
          {/* Communication Activity */}
          <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Communication Activity</h2>
            </div>

            <div className="flex flex-col content-center">
              {communicationLog.map((item) => (
                <div key={item.type} className="flex-1 mb-2">
                  <div className="flex justify-between content-center pt-2 pb-2">
                    <h3>{item.type}</h3>
                    <p className="flex font-semibold">{item.count}</p>
                  </div>

                  <div>
                    <div className="flex rounded-md bg-gray-400">
                      <div 
                        className="relative h-5 rounded-md bg-blue-600" 
                        style={{ width: `${Math.min((item.count / 50) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Event Participation */}
          <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5">
            <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Event Participation</h2>
            </div>

            <div className="h-full w-full flex justify-center">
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
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        stepSize: 1
                      }
                    }
                  }
                }}
                data={{
                  labels: eventParticipation.map((item) => item.month),
                  datasets: [{
                    data: eventParticipation.map((item) => item.events),
                    backgroundColor: 'rgba(168, 85, 247, 1)',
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