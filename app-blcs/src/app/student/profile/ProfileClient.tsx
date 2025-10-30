"use client";

import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function ProfileClient({ data }: { data: any }) {
  const { cognito, dynamo, incidents } = data;

  const academicProgress = [
    { name: "Overall Progress", result: 85 },
    { name: "Reading", result: 95 },
    { name: "Writing", result: 55 },
    { name: "Speaking", result: 65 },
  ];

  const attendances = [
    { month: "January", rate: 25 },
    { month: "February", rate: 70 },
    { month: "March", rate: 80 },
    { month: "April", rate: 90 },
    { month: "May", rate: 97 },
    { month: "June", rate: 95 },
  ];

  return (
    <div className="h-auto m-3 sm:m-4 lg:m-5">
      <div className="flex flex-col sm:flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        <div className="flex flex-col flex-1">
          {/* Student Info */}
          <section className="flex flex-1 flex-col border border-gray-400 rounded-lg p-4">
            <div className="flex justify-between mb-4 border-b-2 border-gray-500 flex-1 w-full pb-4">
              <div className="content-center">
                <h2 className="text-lg font-bold">
                  {`${dynamo.firstName ?? ""} ${dynamo.lastName ?? ""}`.trim() || "—"}
                </h2>
                <p className="text-sm">Email: {cognito.email ?? "—"}</p>
                <p className="text-sm">Year Level: {dynamo.yearLevel ?? "—"}</p>
              </div>
              <div className="h-16 w-16 rounded-sm bg-gray-400"></div>
            </div>

            <div className="mb-4 border-b-2 border-gray-500 w-full pb-4">
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Gender</h1>
                <p>{dynamo.gender ?? "—"}</p>
              </div>
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Date of Birth</h1>
                <p>
                  {dynamo.birthDate
                    ? new Date(dynamo.birthDate * 1000).toLocaleDateString()
                    : "—"}
                </p>
              </div>
            </div>

            <div>
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Allergens</h1>
                <p>{dynamo.allergens ?? "—"}</p>
              </div>
              <div className="pb-2 pt-2">
                <h1 className="font-semibold">Conditions</h1>
                <p>{dynamo.conditions ?? "—"}</p>
              </div>
            </div>
          </section>

          {/* Emergency Contacts */}
          <section className="flex-1 flex-col border border-gray-400 rounded-lg p-4 mt-3 sm:mt-4 lg:mt-5 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
              <h2 className="text-lg font-bold">Emergency Contacts</h2>
            </div>
            {Array.isArray(dynamo.contacts) && dynamo.contacts.length > 0 ? (
              <div className="flex flex-col">
                {dynamo.contacts.map((contact: any) => (
                  <div className="pb-2 pt-2" key={contact.name}>
                    <h1 className="font-semibold">{contact.name}</h1>
                    <p>{contact.phoneNumber}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No emergency contacts listed.</p>
            )}
          </section>
        </div>

        {/* Behaviour (Dynamic Incidents) */}
        <div className="flex flex-col flex-1">
          <section className="h-full flex flex-1 flex-col border border-gray-400 rounded-lg p-4 mb-3 sm:mb-4 lg:mb-0">
            <div className="border-b-2 pb-2 mb-2 border-gray-500 w-full">
              <h2 className="text-lg font-bold">Behaviour</h2>
            </div>

            {Array.isArray(incidents) && incidents.length > 0 ? (
              <div className="flex flex-col gap-3">
                {incidents.map((incident: any) => (
                  <div
                    key={incident.METADATA}
                    className="border-b border-gray-400 pb-2"
                  >
                    <h3 className="font-semibold text-emerald-700">
                      {incident.incidentType ?? "Unknown Type"}
                    </h3>
                    <p className="text-sm text-gray-700">
                      {incident.incidentMessage ?? "No details provided."}
                    </p>
                    {incident.incidentDate && (
                      <p className="text-xs text-gray-500">
                        {new Date(incident.incidentDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p>No recorded incidents.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
