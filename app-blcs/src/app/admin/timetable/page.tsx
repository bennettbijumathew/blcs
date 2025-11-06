export const dynamic = "force-dynamic";

import TimetableClient from "./TimetableClient";

interface Timetable {
  id: string;
  classId: string;
  className: string;
  date: string;
  startTime: string;
  endTime: string;
  recurring: string;
  createdAt: string;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || "http://localhost:3000";

async function getTimetableData(): Promise<Timetable[]> {
  try {
    const response = await fetch(`${apiLink}/admin/timetable`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Failed to fetch timetables: ${response.status}`);
      return [];
    }

    const data: Timetable[] = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching timetables:", error);
    return [];
  }
}

export default async function TimetablePage() {
  const timetableData = await getTimetableData();
  console.log(timetableData)
  return <TimetableClient timetableData={timetableData} />;
}