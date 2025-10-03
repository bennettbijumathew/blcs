/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import {
  ExclamationTriangleIcon,
  CheckCircleIcon,
  CalendarIcon,
  ChartBarIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import Sidebar from "@/components/guardian/common/sidebar";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function BehaviorContent() {
  const searchParams = useSearchParams();
  const rawStudentId = searchParams.get("studentId") || "student#1";
  const studentId = encodeURIComponent(rawStudentId);

  const { data: behaviorIncidents = [], error } = useSWR(
    `/api/behaviour/${studentId}`,
    fetcher
  );

  const [activeTab, setActiveTab] = useState<
    "overview" | "incidents" | "trends"
  >("overview");

  const studentData = {
    id: 1,
    name: "Cameron Wolley",
    yearLevel: 4,
    age: 9,
    class: "Intermediate Level",
    behavior: {
      detentions: behaviorIncidents.filter((i: any) => i.type === "Detention")
        .length,
      incidents: behaviorIncidents.filter((i: any) => i.type === "Incident")
        .length,
      suspensions: behaviorIncidents.filter((i: any) => i.type === "Suspension")
        .length,
    },
  };

  const monthlyBehaviorData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2024, i, 1).toLocaleString("default", { month: "short" }),
    detentions: behaviorIncidents.filter(
      (inc: any) =>
        new Date(inc.recordDate).getMonth() === i && inc.type === "Detention"
    ).length,
    incidents: behaviorIncidents.filter(
      (inc: any) =>
        new Date(inc.recordDate).getMonth() === i && inc.type === "Incident"
    ).length,
    suspensions: behaviorIncidents.filter(
      (inc: any) =>
        new Date(inc.recordDate).getMonth() === i && inc.type === "Suspension"
    ).length,
  }));

  const behaviorData = [
    {
      name: "Detentions",
      value: studentData.behavior.detentions,
      color: "#f59e0b",
    },
    {
      name: "Incidents",
      value: studentData.behavior.incidents,
      color: "#ef4444",
    },
    {
      name: "Suspensions",
      value: studentData.behavior.suspensions,
      color: "#dc2626",
    },
  ];

  const totalIssues =
    studentData.behavior.detentions +
    studentData.behavior.incidents +
    studentData.behavior.suspensions;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-800";
      case "Active":
        return "bg-red-100 text-red-800";
      case "Under Review":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    if (type === "Suspension") return "bg-red-200 text-red-900";
    if (type === "Incident") return "bg-red-100 text-red-800";
    if (type === "Detention") return "bg-orange-100 text-orange-800";
    return "bg-gray-100 text-gray-800";
  };

  if (error)
    return <div className="p-4 text-red-600">Failed to load incidents</div>;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavHeader />
      <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
        <Sidebar activePage="behavior" />
        <div className="flex-1 overflow-hidden">
          <main className="overflow-y-auto px-4 py-6 lg:px-8">
            <div className="w-full lg:max-w-7xl lg:mx-auto">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Behavior
              </h1>

              <div className="bg-white rounded-lg shadow-sm border mb-6">
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8 px-6 pt-4">
                    {[
                      { id: "overview", name: "Overview", icon: ChartBarIcon },
                      {
                        id: "incidents",
                        name: "Incident History",
                        icon: ExclamationTriangleIcon,
                      },
                      {
                        id: "trends",
                        name: "Behavior Trends",
                        icon: CalendarIcon,
                      },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() =>
                          setActiveTab(
                            tab.id as "overview" | "incidents" | "trends"
                          )
                        }
                        className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                          activeTab === tab.id
                            ? "border-green-500 text-green-600"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                      >
                        <tab.icon className="w-4 h-4" />
                        {tab.name}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="p-6">
                  {/* Overview Tab */}
                  {activeTab === "overview" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Behavior Summary */}
                        <div className="lg:col-span-2">
                          <div className="bg-white rounded-lg border shadow-sm">
                            <div className="p-6 border-b border-gray-200">
                              <h3 className="text-lg font-semibold flex items-center gap-2">
                                <ExclamationTriangleIcon className="w-5 h-5" />{" "}
                                Behavior Summary
                              </h3>
                              <p className="text-sm text-gray-600 mt-1">
                                Overview of {studentData.name}&apos;s behavior
                                record this academic year
                              </p>
                            </div>
                            <div className="p-6">
                              <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="text-center p-4 bg-orange-50 rounded-lg">
                                  <div className="text-2xl font-bold text-orange-800">
                                    {studentData.behavior.detentions}
                                  </div>
                                  <div className="text-sm text-orange-600">
                                    Detentions
                                  </div>
                                </div>
                                <div className="text-center p-4 bg-red-50 rounded-lg">
                                  <div className="text-2xl font-bold text-red-800">
                                    {studentData.behavior.incidents}
                                  </div>
                                  <div className="text-sm text-red-600">
                                    Incidents
                                  </div>
                                </div>
                                <div className="text-center p-4 bg-red-100 rounded-lg">
                                  <div className="text-2xl font-bold text-red-900">
                                    {studentData.behavior.suspensions}
                                  </div>
                                  <div className="text-sm text-red-700">
                                    Suspensions
                                  </div>
                                </div>
                              </div>

                              {totalIssues > 0 ? (
                                <div className="h-48">
                                  <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                  >
                                    <PieChart>
                                      <Pie
                                        data={behaviorData.filter(
                                          (item) => item.value > 0
                                        )}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={40}
                                        outerRadius={80}
                                        dataKey="value"
                                      >
                                        {behaviorData.map((entry, index) => (
                                          <Cell
                                            key={`cell-${index}`}
                                            fill={entry.color}
                                          />
                                        ))}
                                      </Pie>
                                      <Tooltip />
                                    </PieChart>
                                  </ResponsiveContainer>
                                </div>
                              ) : (
                                <div className="text-center py-8">
                                  <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-3" />
                                  <p className="text-lg font-medium text-green-600">
                                    Excellent Behavior!
                                  </p>
                                  <p className="text-gray-500">
                                    No behavior issues recorded
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Recent Activity */}
                        <div>
                          <div className="bg-white rounded-lg border shadow-sm">
                            <div className="p-6 border-b border-gray-200">
                              <h3 className="text-lg font-semibold">
                                Recent Activity
                              </h3>
                            </div>
                            <div className="p-6 space-y-3">
                              {behaviorIncidents
                                .slice(0, 3)
                                .map((incident: any, idx: number) => (
                                  <div
                                    key={idx}
                                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                                  >
                                    <div
                                      className={`w-3 h-3 rounded-full mt-2 ${
                                        incident.type === "Suspension"
                                          ? "bg-red-600"
                                          : incident.type === "Incident"
                                          ? "bg-red-400"
                                          : "bg-orange-400"
                                      }`}
                                    />
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span
                                          className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
                                            incident.type
                                          )}`}
                                        >
                                          {incident.type}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                          {incident.recordDate}
                                        </span>
                                      </div>
                                      <p className="text-sm text-gray-800 line-clamp-2">
                                        {incident.reason}
                                      </p>
                                      <span
                                        className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                                          incident.status
                                        )}`}
                                      >
                                        {incident.status}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Incidents Tab */}
                  {activeTab === "incidents" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">
                          Behavior Incident History
                        </h3>
                        <span className="text-sm text-gray-500">
                          {behaviorIncidents.length} total incidents
                        </span>
                      </div>

                      {behaviorIncidents.length > 0 ? (
                        <div className="space-y-4">
                          {behaviorIncidents.map(
                            (incident: any, idx: number) => (
                              <div
                                key={idx}
                                className="bg-white rounded-lg border shadow-sm p-6"
                              >
                                <div className="flex justify-between items-start mb-4">
                                  <div className="flex items-center gap-3">
                                    <span
                                      className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
                                        incident.type
                                      )}`}
                                    >
                                      {incident.type}
                                    </span>
                                    <span
                                      className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                                        incident.status
                                      )}`}
                                    >
                                      {incident.status}
                                    </span>
                                  </div>
                                  <span className="text-sm text-gray-500">
                                    {incident.recordDate}
                                  </span>
                                </div>

                                <div className="space-y-3">
                                  <div>
                                    <h4 className="font-medium text-gray-900 mb-1">
                                      Incident Description
                                    </h4>
                                    <p className="text-gray-700">
                                      {incident.reason}
                                    </p>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium text-gray-600">
                                        Reported by:
                                      </span>
                                      <span className="ml-2 text-gray-800">
                                        {incident.reportedBy}
                                      </span>
                                    </div>
                                    {incident.resolution && (
                                      <div>
                                        <span className="font-medium text-gray-600">
                                          Resolution:
                                        </span>
                                        <span className="ml-2 text-gray-800">
                                          {incident.resolution}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg border shadow-sm text-center py-12">
                          <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-700 mb-2">
                            No Incidents Recorded
                          </h3>
                          <p className="text-gray-500">
                            {studentData.name} has maintained excellent
                            behavior!
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Trends Tab */}
                  {activeTab === "trends" && (
                    <div className="space-y-6">
                      <div className="bg-white rounded-lg border shadow-sm">
                        <div className="p-6 border-b border-gray-200">
                          <h3 className="text-lg font-semibold">
                            Monthly Behavior Trends
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Track behavior patterns over the academic year
                          </p>
                        </div>
                        <div className="p-6 h-80">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyBehaviorData}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="month" />
                              <YAxis />
                              <Tooltip />
                              <Bar
                                dataKey="detentions"
                                fill="#f59e0b"
                                name="Detentions"
                              />
                              <Bar
                                dataKey="incidents"
                                fill="#ef4444"
                                name="Incidents"
                              />
                              <Bar
                                dataKey="suspensions"
                                fill="#dc2626"
                                name="Suspensions"
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-green-600 mb-2">
                            Improving
                          </div>
                          <p className="text-sm text-gray-600">
                            Behavior trend shows positive improvement over
                            recent months
                          </p>
                        </div>
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-2">
                            {behaviorIncidents.length}
                          </div>
                          <p className="text-sm text-gray-600">
                            Total incidents this academic year
                          </p>
                        </div>
                        <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
                          <div className="text-2xl font-bold text-orange-600">
                            Jan
                          </div>
                          <p className="text-sm text-gray-600">
                            Last incident-free month
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function ParentBehaviorPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <BehaviorContent />
    </Suspense>
  );
}

// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState } from "react";
// import useSWR from "swr";
// import {
//   ExclamationTriangleIcon,
//   CheckCircleIcon,
//   CalendarIcon,
//   ChartBarIcon,
//   DocumentTextIcon,
// } from "@heroicons/react/24/outline";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   BarChart,
//   Bar,
// } from "recharts";

// import Sidebar from "@/components/guardian/common/sidebar";
// import NavHeader from "@/components/guardian/common/header";
// import Footer from "@/components/guardian/common/footer";

// const fetcher = (url: string) => fetch(url).then((res) => res.json());

// export default function ParentBehaviorPage({ studentId = "student#1" }) {
//   const [activeTab, setActiveTab] = useState<
//     "overview" | "incidents" | "trends"
//   >("overview");

//   const { data: behaviorIncidents = [], error } = useSWR(
//     `/api/behavior/${encodeURIComponent(studentId)}`,
//     fetcher
//   );

//   const studentData = {
//     id: 1,
//     name: "Cameron Wolley",
//     yearLevel: 4,
//     age: 9,
//     class: "Intermediate Level",
//     behavior: {
//       detentions: behaviorIncidents.filter((i: any) => i.type === "Detention")
//         .length,
//       incidents: behaviorIncidents.filter((i: any) => i.type === "Incident")
//         .length,
//       suspensions: behaviorIncidents.filter((i: any) => i.type === "Suspension")
//         .length,
//     },
//   };

//   const monthlyBehaviorData = Array.from({ length: 12 }, (_, i) => ({
//     month: new Date(2024, i, 1).toLocaleString("default", { month: "short" }),
//     detentions: behaviorIncidents.filter(
//       (inc: any) =>
//         new Date(inc.recordDate).getMonth() === i && inc.type === "Detention"
//     ).length,
//     incidents: behaviorIncidents.filter(
//       (inc: any) =>
//         new Date(inc.recordDate).getMonth() === i && inc.type === "Incident"
//     ).length,
//     suspensions: behaviorIncidents.filter(
//       (inc: any) =>
//         new Date(inc.recordDate).getMonth() === i && inc.type === "Suspension"
//     ).length,
//   }));

//   const behaviorData = [
//     {
//       name: "Detentions",
//       value: studentData.behavior.detentions,
//       color: "#f59e0b",
//     },
//     {
//       name: "Incidents",
//       value: studentData.behavior.incidents,
//       color: "#ef4444",
//     },
//     {
//       name: "Suspensions",
//       value: studentData.behavior.suspensions,
//       color: "#dc2626",
//     },
//   ];

//   const totalIssues =
//     studentData.behavior.detentions +
//     studentData.behavior.incidents +
//     studentData.behavior.suspensions;

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Resolved":
//         return "bg-green-100 text-green-800";
//       case "Active":
//         return "bg-red-100 text-red-800";
//       case "Under Review":
//         return "bg-yellow-100 text-yellow-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   const getTypeColor = (type: string) => {
//     if (type === "Suspension") return "bg-red-200 text-red-900";
//     if (type === "Incident") return "bg-red-100 text-red-800";
//     if (type === "Detention") return "bg-orange-100 text-orange-800";
//     return "bg-gray-100 text-gray-800";
//   };

//   if (error)
//     return <div className="p-4 text-red-600">Failed to load incidents</div>;

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">
//       <NavHeader />
//       <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
//         <Sidebar activePage="behavior" />
//         <div className="flex-1 overflow-hidden">
//           <main className="overflow-y-auto px-4 py-6 lg:px-8">
//             <div className="w-full lg:max-w-7xl lg:mx-auto">
//               <h1 className="text-2xl font-bold text-gray-800 mb-6">
//                 Behavior
//               </h1>

//               {/* Tabs */}
//               <div className="bg-white rounded-lg shadow-sm border mb-6">
//                 <div className="border-b border-gray-200">
//                   <nav className="flex space-x-8 px-6 pt-4">
//                     {[
//                       { id: "overview", name: "Overview", icon: ChartBarIcon },
//                       {
//                         id: "incidents",
//                         name: "Incident History",
//                         icon: ExclamationTriangleIcon,
//                       },
//                       {
//                         id: "trends",
//                         name: "Behavior Trends",
//                         icon: CalendarIcon,
//                       },
//                     ].map((tab) => (
//                       <button
//                         key={tab.id}
//                         onClick={() =>
//                           setActiveTab(
//                             tab.id as "overview" | "incidents" | "trends"
//                           )
//                         }
//                         className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
//                           activeTab === tab.id
//                             ? "border-green-500 text-green-600"
//                             : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                         }`}
//                       >
//                         <tab.icon className="w-4 h-4" />
//                         {tab.name}
//                       </button>
//                     ))}
//                   </nav>
//                 </div>

//                 <div className="p-6">
//                   {activeTab === "overview" && (
//                     <div className="space-y-6">
//                       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                         {/* Behavior Summary */}
//                         <div className="lg:col-span-2">
//                           <div className="bg-white rounded-lg border shadow-sm">
//                             <div className="p-6 border-b border-gray-200">
//                               <h3 className="text-lg font-semibold flex items-center gap-2">
//                                 <ExclamationTriangleIcon className="w-5 h-5" />
//                                 Behavior Summary
//                               </h3>
//                               <p className="text-sm text-gray-600 mt-1">
//                                 Overview of {studentData.name}&apos;s behavior
//                                 record this academic year
//                               </p>
//                             </div>
//                             <div className="p-6">
//                               <div className="grid grid-cols-3 gap-4 mb-6">
//                                 <div className="text-center p-4 bg-orange-50 rounded-lg">
//                                   <div className="text-2xl font-bold text-orange-800">
//                                     {studentData.behavior.detentions}
//                                   </div>
//                                   <div className="text-sm text-orange-600">
//                                     Detentions
//                                   </div>
//                                 </div>
//                                 <div className="text-center p-4 bg-red-50 rounded-lg">
//                                   <div className="text-2xl font-bold text-red-800">
//                                     {studentData.behavior.incidents}
//                                   </div>
//                                   <div className="text-sm text-red-600">
//                                     Incidents
//                                   </div>
//                                 </div>
//                                 <div className="text-center p-4 bg-red-100 rounded-lg">
//                                   <div className="text-2xl font-bold text-red-900">
//                                     {studentData.behavior.suspensions}
//                                   </div>
//                                   <div className="text-sm text-red-700">
//                                     Suspensions
//                                   </div>
//                                 </div>
//                               </div>

//                               {totalIssues > 0 ? (
//                                 <div className="h-48">
//                                   <ResponsiveContainer
//                                     width="100%"
//                                     height="100%"
//                                   >
//                                     <PieChart>
//                                       <Pie
//                                         data={behaviorData.filter(
//                                           (item) => item.value > 0
//                                         )}
//                                         cx="50%"
//                                         cy="50%"
//                                         innerRadius={40}
//                                         outerRadius={80}
//                                         dataKey="value"
//                                       >
//                                         {behaviorData.map((entry, index) => (
//                                           <Cell
//                                             key={`cell-${index}`}
//                                             fill={entry.color}
//                                           />
//                                         ))}
//                                       </Pie>
//                                       <Tooltip />
//                                     </PieChart>
//                                   </ResponsiveContainer>
//                                 </div>
//                               ) : (
//                                 <div className="text-center py-8">
//                                   <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-3" />
//                                   <p className="text-lg font-medium text-green-600">
//                                     Excellent Behavior!
//                                   </p>
//                                   <p className="text-gray-500">
//                                     No behavior issues recorded
//                                   </p>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         </div>

//                         {/* Recent Activity */}
//                         <div>
//                           <div className="bg-white rounded-lg border shadow-sm">
//                             <div className="p-6 border-b border-gray-200">
//                               <h3 className="text-lg font-semibold">
//                                 Recent Activity
//                               </h3>
//                             </div>
//                             <div className="p-6">
//                               <div className="space-y-3">
//                                 {behaviorIncidents
//                                   .slice(0, 3)
//                                   .map((incident: any, idx: number) => (
//                                     <div
//                                       key={idx}
//                                       className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
//                                     >
//                                       <div
//                                         className={`w-3 h-3 rounded-full mt-2 ${
//                                           incident.type === "Suspension"
//                                             ? "bg-red-600"
//                                             : incident.type === "Incident"
//                                             ? "bg-red-400"
//                                             : "bg-orange-400"
//                                         }`}
//                                       />
//                                       <div className="flex-1 min-w-0">
//                                         <div className="flex items-center gap-2 mb-1">
//                                           <span
//                                             className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
//                                               incident.type
//                                             )}`}
//                                           >
//                                             {incident.type}
//                                           </span>
//                                           <span className="text-xs text-gray-500">
//                                             {incident.recordDate}
//                                           </span>
//                                         </div>
//                                         <p className="text-sm text-gray-800 line-clamp-2">
//                                           {incident.reason}
//                                         </p>
//                                         <span
//                                           className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
//                                             incident.status
//                                           )}`}
//                                         >
//                                           {incident.status}
//                                         </span>
//                                       </div>
//                                     </div>
//                                   ))}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "incidents" && (
//                     <div className="space-y-4">
//                       <div className="flex justify-between items-center">
//                         <h3 className="text-lg font-semibold">
//                           Behavior Incident History
//                         </h3>
//                         <span className="text-sm text-gray-500">
//                           {behaviorIncidents.length} total incidents
//                         </span>
//                       </div>

//                       {behaviorIncidents.length > 0 ? (
//                         <div className="space-y-4">
//                           {behaviorIncidents.map(
//                             (incident: any, idx: number) => (
//                               <div
//                                 key={idx}
//                                 className="bg-white rounded-lg border shadow-sm p-6"
//                               >
//                                 <div className="flex justify-between items-start mb-4">
//                                   <div className="flex items-center gap-3">
//                                     <span
//                                       className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
//                                         incident.type
//                                       )}`}
//                                     >
//                                       {incident.type}
//                                     </span>
//                                     <span
//                                       className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
//                                         incident.status
//                                       )}`}
//                                     >
//                                       {incident.status}
//                                     </span>
//                                   </div>
//                                   <span className="text-sm text-gray-500">
//                                     {incident.recordDate}
//                                   </span>
//                                 </div>

//                                 <div className="space-y-3">
//                                   <div>
//                                     <h4 className="font-medium text-gray-900 mb-1">
//                                       Incident Description
//                                     </h4>
//                                     <p className="text-gray-700">
//                                       {incident.reason}
//                                     </p>
//                                   </div>

//                                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//                                     <div>
//                                       <span className="font-medium text-gray-600">
//                                         Reported by:
//                                       </span>
//                                       <span className="ml-2 text-gray-800">
//                                         {incident.reportedBy}
//                                       </span>
//                                     </div>
//                                     {incident.resolution && (
//                                       <div>
//                                         <span className="font-medium text-gray-600">
//                                           Resolution:
//                                         </span>
//                                         <span className="ml-2 text-gray-800">
//                                           {incident.resolution}
//                                         </span>
//                                       </div>
//                                     )}
//                                   </div>
//                                 </div>
//                               </div>
//                             )
//                           )}
//                         </div>
//                       ) : (
//                         <div className="bg-white rounded-lg border shadow-sm text-center py-12">
//                           <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                           <h3 className="text-lg font-medium text-gray-700 mb-2">
//                             No Incidents Recorded
//                           </h3>
//                           <p className="text-gray-500">
//                             {studentData.name} has maintained excellent
//                             behavior!
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {activeTab === "trends" && (
//                     <div className="space-y-6">
//                       <div className="bg-white rounded-lg border shadow-sm">
//                         <div className="p-6 border-b border-gray-200">
//                           <h3 className="text-lg font-semibold">
//                             Monthly Behavior Trends
//                           </h3>
//                           <p className="text-sm text-gray-600 mt-1">
//                             Track behavior patterns over the academic year
//                           </p>
//                         </div>
//                         <div className="p-6">
//                           <div className="h-80">
//                             <ResponsiveContainer width="100%" height="100%">
//                               <BarChart data={monthlyBehaviorData}>
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="month" />
//                                 <YAxis />
//                                 <Tooltip />
//                                 <Bar
//                                   dataKey="detentions"
//                                   fill="#f59e0b"
//                                   name="Detentions"
//                                 />
//                                 <Bar
//                                   dataKey="incidents"
//                                   fill="#ef4444"
//                                   name="Incidents"
//                                 />
//                                 <Bar
//                                   dataKey="suspensions"
//                                   fill="#dc2626"
//                                   name="Suspensions"
//                                 />
//                               </BarChart>
//                             </ResponsiveContainer>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-green-600 mb-2">
//                             Improving
//                           </div>
//                           <p className="text-sm text-gray-600">
//                             Behavior trend shows positive improvement over
//                             recent months
//                           </p>
//                         </div>
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-blue-600 mb-2">
//                             {behaviorIncidents.length}
//                           </div>
//                           <p className="text-sm text-gray-600">
//                             Total incidents this academic year
//                           </p>
//                         </div>
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-orange-600">
//                             Jan
//                           </div>
//                           <p className="text-sm text-gray-600">
//                             Last incident-free month
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }
// --------------------------------------------
/* eslint-disable @typescript-eslint/no-unused-vars */
// "use client"

// import { useState } from "react"
// import {
//   ExclamationTriangleIcon,
//   CheckCircleIcon,
//   CalendarIcon,
//   ChartBarIcon,
//   DocumentTextIcon,
// } from "@heroicons/react/24/outline"
// import { PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts"

// import Sidebar from "@/components/guardian/common/sidebar"
// import NavHeader from "@/components/guardian/common/header";
// import Footer from "@/components/guardian/common/footer";

// // Mock data for Cameron Wolley (from the dashboard image)
// const studentData = {
//   id: 1,
//   name: "Cameron Wolley",
//   yearLevel: 4,
//   age: 9,
//   class: "Intermediate Level",
//   behavior: {
//     detentions: 2,
//     incidents: 1,
//     suspensions: 0,
//   },
// }

// const behaviorIncidents = [
//   {
//     id: "1",
//     type: "Detention",
//     reason: "Late submission of Bengali writing assignment",
//     date: "2024-01-15",
//     reportedBy: "Ms. Rahman",
//     status: "Resolved",
//     resolution: "Assignment completed during detention period",
//   },
//   {
//     id: "2",
//     type: "Incident",
//     reason: "Disrupting cultural dance practice session",
//     date: "2024-01-08",
//     reportedBy: "Mr. Ahmed",
//     status: "Resolved",
//     resolution: "Discussed importance of respecting cultural activities",
//   },
//   {
//     id: "3",
//     type: "Detention",
//     reason: "Not bringing required Bengali textbook to class",
//     date: "2023-12-20",
//     reportedBy: "Ms. Khan",
//     status: "Resolved",
//     resolution: "Parent contacted, textbook provided",
//   },
// ]

// const monthlyBehaviorData = [
//   { month: "Sep", incidents: 0, detentions: 1, suspensions: 0 },
//   { month: "Oct", incidents: 0, detentions: 0, suspensions: 0 },
//   { month: "Nov", incidents: 0, detentions: 1, suspensions: 0 },
//   { month: "Dec", incidents: 1, detentions: 0, suspensions: 0 },
//   { month: "Jan", incidents: 0, detentions: 0, suspensions: 0 },
// ]

// export default function ParentBehaviorPage() {
//   const [activeTab, setActiveTab] = useState<"overview" | "incidents" | "trends">("overview")

//   const behaviorData = [
//     { name: "Detentions", value: studentData.behavior.detentions, color: "#f59e0b" },
//     { name: "Incidents", value: studentData.behavior.incidents, color: "#ef4444" },
//     { name: "Suspensions", value: studentData.behavior.suspensions, color: "#dc2626" },
//   ]

//   const totalIssues =
//     studentData.behavior.detentions + studentData.behavior.incidents + studentData.behavior.suspensions

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Resolved":
//         return "bg-green-100 text-green-800"
//       case "Active":
//         return "bg-red-100 text-red-800"
//       case "Under Review":
//         return "bg-yellow-100 text-yellow-800"
//       default:
//         return "bg-gray-100 text-gray-800"
//     }
//   }

//   const getTypeColor = (type: string) => {
//     if (type === "Suspension") {
//       return "bg-red-200 text-red-900"
//     } else if (type === "Incident") {
//       return "bg-red-100 text-red-800"
//     } else if (type === "Detention") {
//       return "bg-orange-100 text-orange-800"
//     } else {
//       return "bg-gray-100 text-gray-800"
//     }
//   }

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">
//       <NavHeader />
//       <div className="flex flex-1 overflow-hidden lg:pl-4 pt-4">
//         {/* Sidebar */}
//         <Sidebar activePage="behavior" />

//         {/* Main Content */}
//         <div className="flex-1 overflow-hidden">
//           <main className="overflow-y-auto px-4 py-6 lg:px-8">
//             <div className="w-full lg:max-w-7xl lg:mx-auto">
//               <h1 className="text-2xl font-bold text-gray-800 mb-6">Behavior</h1>

//               {/* Tab Navigation */}
//               <div className="bg-white rounded-lg shadow-sm border mb-6">
//                 <div className="border-b border-gray-200">
//                   <nav className="flex space-x-8 px-6 pt-4">
//                     {[
//                       { id: "overview", name: "Overview", icon: ChartBarIcon },
//                       { id: "incidents", name: "Incident History", icon: ExclamationTriangleIcon },
//                       { id: "trends", name: "Behavior Trends", icon: CalendarIcon },
//                     ].map((tab) => (
//                       <button
//                         key={tab.id}
//                         onClick={() => setActiveTab(tab.id as "overview" | "incidents" | "trends")}
//                         className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
//                           activeTab === tab.id
//                             ? "border-green-500 text-green-600"
//                             : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                         }`}
//                       >
//                         <tab.icon className="w-4 h-4" />
//                         {tab.name}
//                       </button>
//                     ))}
//                   </nav>
//                 </div>

//                 <div className="p-6">
//                   {activeTab === "overview" && (
//                     <div className="space-y-6">
//                       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                         {/* Behavior Summary */}
//                         <div className="lg:col-span-2">
//                           <div className="bg-white rounded-lg border shadow-sm">
//                             <div className="p-6 border-b border-gray-200">
//                               <h3 className="text-lg font-semibold flex items-center gap-2">
//                                 <ExclamationTriangleIcon className="w-5 h-5" />
//                                 Behavior Summary
//                               </h3>
//                               <p className="text-sm text-gray-600 mt-1">
//                                 Overview of {studentData.name}&apos;s behavior record this academic year
//                               </p>
//                             </div>
//                             <div className="p-6">
//                               <div className="grid grid-cols-3 gap-4 mb-6">
//                                 <div className="text-center p-4 bg-orange-50 rounded-lg">
//                                   <div className="text-2xl font-bold text-orange-800">
//                                     {studentData.behavior.detentions}
//                                   </div>
//                                   <div className="text-sm text-orange-600">Detentions</div>
//                                 </div>
//                                 <div className="text-center p-4 bg-red-50 rounded-lg">
//                                   <div className="text-2xl font-bold text-red-800">
//                                     {studentData.behavior.incidents}
//                                   </div>
//                                   <div className="text-sm text-red-600">Incidents</div>
//                                 </div>
//                                 <div className="text-center p-4 bg-red-100 rounded-lg">
//                                   <div className="text-2xl font-bold text-red-900">
//                                     {studentData.behavior.suspensions}
//                                   </div>
//                                   <div className="text-sm text-red-700">Suspensions</div>
//                                 </div>
//                               </div>

//                               {totalIssues > 0 ? (
//                                 <div className="h-48">
//                                   <ResponsiveContainer width="100%" height="100%">
//                                     <PieChart>
//                                       <Pie
//                                         data={behaviorData.filter((item) => item.value > 0)}
//                                         cx="50%"
//                                         cy="50%"
//                                         innerRadius={40}
//                                         outerRadius={80}
//                                         dataKey="value"
//                                       >
//                                         {behaviorData.map((entry, index) => (
//                                           <Cell key={`cell-${index}`} fill={entry.color} />
//                                         ))}
//                                       </Pie>
//                                       <Tooltip />
//                                     </PieChart>
//                                   </ResponsiveContainer>
//                                 </div>
//                               ) : (
//                                 <div className="text-center py-8">
//                                   <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-3" />
//                                   <p className="text-lg font-medium text-green-600">Excellent Behavior!</p>
//                                   <p className="text-gray-500">No behavior issues recorded</p>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         </div>

//                         {/* Recent Activity */}
//                         <div>
//                           <div className="bg-white rounded-lg border shadow-sm">
//                             <div className="p-6 border-b border-gray-200">
//                               <h3 className="text-lg font-semibold">Recent Activity</h3>
//                             </div>
//                             <div className="p-6">
//                               <div className="space-y-3">
//                                 {behaviorIncidents.slice(0, 3).map((incident) => (
//                                   <div
//                                     key={incident.id}
//                                     className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
//                                   >
//                                     <div
//                                       className={`w-3 h-3 rounded-full mt-2 ${
//                                         incident.type === "Suspension"
//                                           ? "bg-red-600"
//                                           : incident.type === "Incident"
//                                             ? "bg-red-400"
//                                             : "bg-orange-400"
//                                       }`}
//                                     />
//                                     <div className="flex-1 min-w-0">
//                                       <div className="flex items-center gap-2 mb-1">
//                                         <span
//                                           className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(incident.type)}`}
//                                         >
//                                           {incident.type}
//                                         </span>
//                                         <span className="text-xs text-gray-500">{incident.date}</span>
//                                       </div>
//                                       <p className="text-sm text-gray-800 line-clamp-2">{incident.reason}</p>
//                                       <span
//                                         className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(incident.status)}`}
//                                       >
//                                         {incident.status}
//                                       </span>
//                                     </div>
//                                   </div>
//                                 ))}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "incidents" && (
//                     <div className="space-y-4">
//                       <div className="flex justify-between items-center">
//                         <h3 className="text-lg font-semibold">Behavior Incident History</h3>
//                         <span className="text-sm text-gray-500">{behaviorIncidents.length} total incidents</span>
//                       </div>

//                       {behaviorIncidents.length > 0 ? (
//                         <div className="space-y-4">
//                           {behaviorIncidents.map((incident) => (
//                             <div key={incident.id} className="bg-white rounded-lg border shadow-sm p-6">
//                               <div className="flex justify-between items-start mb-4">
//                                 <div className="flex items-center gap-3">
//                                   <span
//                                     className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(incident.type)}`}
//                                   >
//                                     {incident.type}
//                                   </span>
//                                   <span
//                                     className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(incident.status)}`}
//                                   >
//                                     {incident.status}
//                                   </span>
//                                 </div>
//                                 <span className="text-sm text-gray-500">{incident.date}</span>
//                               </div>

//                               <div className="space-y-3">
//                                 <div>
//                                   <h4 className="font-medium text-gray-900 mb-1">Incident Description</h4>
//                                   <p className="text-gray-700">{incident.reason}</p>
//                                 </div>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//                                   <div>
//                                     <span className="font-medium text-gray-600">Reported by:</span>
//                                     <span className="ml-2 text-gray-800">{incident.reportedBy}</span>
//                                   </div>
//                                   {incident.resolution && (
//                                     <div>
//                                       <span className="font-medium text-gray-600">Resolution:</span>
//                                       <span className="ml-2 text-gray-800">{incident.resolution}</span>
//                                     </div>
//                                   )}
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       ) : (
//                         <div className="bg-white rounded-lg border shadow-sm text-center py-12">
//                           <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                           <h3 className="text-lg font-medium text-gray-700 mb-2">No Incidents Recorded</h3>
//                           <p className="text-gray-500">{studentData.name} has maintained excellent behavior!</p>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {activeTab === "trends" && (
//                     <div className="space-y-6">
//                       <div className="bg-white rounded-lg border shadow-sm">
//                         <div className="p-6 border-b border-gray-200">
//                           <h3 className="text-lg font-semibold">Monthly Behavior Trends</h3>
//                           <p className="text-sm text-gray-600 mt-1">Track behavior patterns over the academic year</p>
//                         </div>
//                         <div className="p-6">
//                           <div className="h-80">
//                             <ResponsiveContainer width="100%" height="100%">
//                               <BarChart data={monthlyBehaviorData}>
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="month" />
//                                 <YAxis />
//                                 <Tooltip />
//                                 <Bar dataKey="detentions" fill="#f59e0b" name="Detentions" />
//                                 <Bar dataKey="incidents" fill="#ef4444" name="Incidents" />
//                                 <Bar dataKey="suspensions" fill="#dc2626" name="Suspensions" />
//                               </BarChart>
//                             </ResponsiveContainer>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-green-600 mb-2">Improving</div>
//                           <p className="text-sm text-gray-600">
//                             Behavior trend shows positive improvement over recent months
//                           </p>
//                         </div>
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-blue-600 mb-2">3</div>
//                           <p className="text-sm text-gray-600">Total incidents this academic year</p>
//                         </div>
//                         <div className="bg-white rounded-lg border shadow-sm p-6 text-center">
//                           <div className="text-2xl font-bold text-orange-600 mb-2">Jan</div>
//                           <p className="text-sm text-gray-600">Last incident-free month</p>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   )
// }
}

export default function ParentBehaviorPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <BehaviorContent />
    </Suspense>
  );
}
