'use client'

import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const teacher = {
  name: 'Sarah Mitchell',
  email: 'sarah.mitchell@school.edu.au',
  employeeId: 'TCH-2019-045',
  phoneNumber: '0412345678',
  department: 'Mathematics',
  position: 'Senior Teacher',
  yearsOfService: 6,
  qualification: 'Master of Education'
}

const classesAssigned = [
  { name: 'Year 7 Mathematics A', students: 28, period: 'Period 1' },
  { name: 'Year 8 Mathematics B', students: 25, period: 'Period 3' },
  { name: 'Year 9 Advanced Math', students: 22, period: 'Period 5' }
]

const teachingMetrics = [
  { type: 'Total Students', amount: 75, color: 'rgba(16, 185, 129, 0.7)', altColor: 'rgba(16, 185, 129, 0.8)' },
  { type: 'Classes Taught', amount: 3, color: 'rgba(59, 130, 246, 0.7)', altColor: 'rgba(59, 130, 246, 0.8)' },
  { type: 'Avg Class Size', amount: 25, color: 'rgba(168, 85, 247, 0.7)', altColor: 'rgba(168, 85, 247, 0.8)' }
]

const activityLog = [
  { type: "Lessons Delivered", count: 48 },
  { type: "Assignments Graded", count: 156 },
  { type: "Parent Meetings", count: 12 },
  { type: "Reports Completed", count: 75 }
]

const weeklySchedule = [
  { day: "Monday", classes: 3 },
  { day: "Tuesday", classes: 2 },
  { day: "Wednesday", classes: 3 },
  { day: "Thursday", classes: 2 },
  { day: "Friday", classes: 3 },
]

export default function TeacherProfile() {
  return (
    <div className="h-auto m-3 sm:m-4 lg:m-5">
      <div className="flex flex-col sm:flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        <div className="flex flex-col flex-1">
          {/* Information Overview */}
          <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
            <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-full pb-4">
              <div className="content-center">
                <h2 className="text-lg font-bold">{teacher.name}</h2>
                <p className="text-sm">Email: {teacher.email}</p>
                <p className="text-sm">Phone: {teacher.phoneNumber}</p>
              </div>
              <div className="h-16 w-16 rounded-sm bg-gray-400"></div>
            </div>

            <div className="mb-4 border-b-2 border-gray-500 w-full pb-4">
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Employee ID</h1>
                <p>{teacher.employeeId}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Department</h1>
                <p>{teacher.department}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Position</h1>
                <p>{teacher.position}</p>
              </div>
            </div>

            <div>
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Qualification</h1>
                <p>{teacher.qualification}</p>
              </div>

              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Years of Service</h1>
                <p>{teacher.yearsOfService} years</p>
              </div>
            </div>
          </section>

          {/* Assigned Classes */}
          <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Assigned Classes</h2>
            </div>

            <div className="flex flex-col">
              {classesAssigned.map((classItem) => (
                <div className="pb-2 pt-2 border-b border-gray-300 last:border-b-0" key={classItem.name}>
                  <h1 className="font-semibold">{classItem.name}</h1>
                  <p className="text-sm">{classItem.students} Students - {classItem.period}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col flex-1">
          {/* Teaching Metrics */}
          <section className="h-full flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 w-full">
              <h2 className="text-lg font-bold">Teaching Metrics</h2>
            </div>

            <div className="flex justify-between mb-4 p-4">
              {teachingMetrics.map((item) => (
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
                    data: teachingMetrics.map((item) => item.amount),
                    backgroundColor: teachingMetrics.map((item) => item.color),
                    borderColor: teachingMetrics.map((item) => item.altColor),
                  }],
                }} 
              />
            </div>
          </section>
        </div>

        <div className="flex flex-col flex-1">
          {/* Activity Summary */}
          <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Activity Summary</h2>
            </div>

            <div className="flex flex-col content-center">
              {activityLog.map((item) => (
                <div key={item.type} className="flex-1 mb-2">
                  <div className="flex justify-between content-center pt-2 pb-2">
                    <h3>{item.type}</h3>
                    <p className="flex font-semibold">{item.count}</p>
                  </div>

                  <div>
                    <div className="flex rounded-md bg-gray-400">
                      <div 
                        className="relative h-5 rounded-md bg-blue-600" 
                        style={{ width: `${Math.min((item.count / 200) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Weekly Schedule */}
          <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5">
            <div className="h-fit border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Weekly Schedule</h2>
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
                  labels: weeklySchedule.map((item) => item.day),
                  datasets: [{
                    data: weeklySchedule.map((item) => item.classes),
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