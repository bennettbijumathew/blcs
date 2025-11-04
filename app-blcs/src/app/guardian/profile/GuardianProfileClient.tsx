"use client";

import { useMemo } from "react";

interface Student {
  ID: string
  METADATA: string
  birthDate: string
  firstName: string
  gender: string 
  lastName: string
}

interface GuardianProfileClientProps {
  data: {
    cognito: {
      username?: string;
      email?: string;
      firstName?: string;
      lastName?: string;
    };
    dynamo?: {
      gender?: string;
      phoneNumber?: string;
      birthDate?: number | string;
    };
    students?: Student[]
  };
}

export default function GuardianProfileClient({ data }: GuardianProfileClientProps) {
  const cognito = data?.cognito ?? {};
  const dynamo = data?.dynamo ?? {};
  const students = data?.students ?? [];

  // Full name
  const fullName = useMemo(() => {
    const first = cognito.firstName ?? "";
    const last = cognito.lastName ?? "";
    return (first + " " + last).trim() || "—";
  }, [cognito.firstName, cognito.lastName]);

  // Safely format birth date
    const formattedBirthDate = useMemo(() => {
    const raw = dynamo.birthDate;
    if (!raw) return "—";

    const num = Number(raw);
    if (isNaN(num)) return String(raw);

    // detect seconds vs milliseconds
    const timestamp = num > 1e12 ? num : num * 1000;
    const date = new Date(timestamp);

    // sanity check: year range
    const year = date.getFullYear();
    if (year < 1900 || year > 2100) return "—";

    return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    }, [dynamo.birthDate]);

  return (
    <div className="flex-1 h-auto m-3 sm:m-4 lg:m-5 flex flex-col gap-y-3 sm:gap-y-4 lg:gap-y-5">
      <section className="flex flex-col border border-gray-400 rounded-lg p-4">
        <div className="flex justify-between border-b-2 border-gray-500 pb-4">
          <div>
            <h2 className="text-lg font-bold">{fullName}</h2>
            <p className="text-sm">Email: {cognito.email ?? "—"}</p>
          </div>
        </div>

        {/* Details */}
        <div className="pb-4 pt-4 border-b border-gray-400">
          <h1 className="font-semibold">Gender</h1>
          <p>{dynamo.gender ?? "—"}</p>
        </div>

        <div className="pb-4 pt-4 border-b border-gray-400">
          <h1 className="font-semibold">Phone Number</h1>
          <p>{dynamo.phoneNumber ?? "—"}</p>
        </div>

        <div className="pt-4">
          <h1 className="font-semibold">Date of Birth</h1>
          <p>{formattedBirthDate}</p>
        </div>
      </section>

      <section className="flex flex-col border border-gray-400 rounded-lg p-4">
        <div className="border-b-2 pb-2 mb-2 border-gray-500 flex-1 w-full">
          <h2 className="text-lg font-bold">Linked Students</h2>
        </div>

        <div className="flex flex-col">
          {students.map((student: Student, index: number) => (
            <div className="pb-2 pt-2 border-b border-gray-300 last:border-b-0" key={index}>
              <h1 className="">{student.firstName} {student.lastName}</h1>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
