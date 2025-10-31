"use client";

import { useMemo } from "react";

interface TeacherProfileClientProps {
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
  };
}

export default function TeacherProfileClient({ data }: TeacherProfileClientProps) {
  const cognito = data?.cognito ?? {};
  const dynamo = data?.dynamo ?? {};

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
    <div className="h-auto m-3 sm:m-4 lg:m-5">
      <div className="flex flex-col sm:flex-col lg:flex-row gap-x-3 sm:gap-x-4 lg:gap-x-5">
        <div className="flex flex-col flex-1">
          {/* Teacher Info Section */}
          <section className="flex flex-col border border-gray-400 rounded-lg p-4">
            <div className="flex justify-between mb-4 border-b-2 border-gray-500 pb-4">
              <div>
                <h2 className="text-lg font-bold">{fullName}</h2>
                <p className="text-sm">Email: {cognito.email ?? "—"}</p>
              </div>
              <div className="h-16 w-16 rounded-sm bg-gray-400"></div>
            </div>

            {/* Details */}
            <div className="pb-2 pt-2 border-b border-gray-400">
              <h1 className="font-semibold">Gender</h1>
              <p>{dynamo.gender ?? "—"}</p>
            </div>

            <div className="pb-2 pt-2 border-b border-gray-400">
              <h1 className="font-semibold">Phone Number</h1>
              <p>{dynamo.phoneNumber ?? "—"}</p>
            </div>

            <div className="pb-2 pt-2">
              <h1 className="font-semibold">Date of Birth</h1>
              <p>{formattedBirthDate}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
