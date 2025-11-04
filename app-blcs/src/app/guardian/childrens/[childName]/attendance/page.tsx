"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import AttendanceClient from "./AttendanceClient";

interface AttendanceRecord {
  ID: string
  METADATA: string
  status: "Present" | "Late" | "Not Present"
  studentId: string
  teacherId: string
  notes?: string
  creationDate?: string
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

export default function AttendancePage() {
  const [studentId, setStudentId] = useState<string | null>(null);
  const [studentFirstName, setStudentFirstName] = useState<string | null>(null);
  const [studentLastName, setStudentLastName] = useState<string | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId") ?? null;
    const selectedChildFirstName = Cookies.get("selectedChildFirstName") ?? null;
    const selectedChildLastName = Cookies.get("selectedChildLastName") ?? null;
    setStudentId(selectedChildId);
    setStudentFirstName(selectedChildFirstName);
    setStudentLastName(selectedChildLastName);
  }, []);

  useEffect(() => {
    if (!studentId) return;

    const fetchAttendance = async () => {
      try {
        const res = await fetch(`${apiLink}/guardian/attendance/${studentId}`, { cache: 'no-store', credentials: "include" });
        const data = await res.json();
        console.log(data)
        setAttendanceRecords(data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAttendance();
  }, [studentId]);

  return studentId ? (
    <AttendanceClient 
      attendanceRecords={attendanceRecords} 
      studentId={studentId} 
      studentName={`${studentFirstName} ${studentLastName}`} 
    />
  ) : (
    <div className="p-4">Loading...</div>
  );
}
