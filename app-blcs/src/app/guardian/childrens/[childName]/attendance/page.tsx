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

const apiLink = "http://localhost:3000";

export default function AttendancePage() {
  const [studentId, setStudentId] = useState<string | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    const selectedChildId = Cookies.get("selectedChildId") ?? null;
    setStudentId(selectedChildId);
  }, []);

  useEffect(() => {
    if (!studentId) return;

    const fetchAttendance = async () => {
      try {
        const res = await fetch(`${apiLink}/guardian/attendance/${studentId}`, { cache: 'no-store', credentials: "include" });
        const data = await res.json();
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
      studentName={`Child ${studentId}`} 
    />
  ) : (
    <div className="p-4">Loading...</div>
  );
}
