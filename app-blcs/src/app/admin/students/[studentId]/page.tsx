"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import { useParams } from "next/navigation";
import Image from "next/image";

interface Student {
    fullName: string;
    studentID: string;

    emergencyInfo: {
        emergencyFullName: string;
        emergencyRelationship: string;
        emergencyPhoneNumber: string;
    };

    medicalInfo: {
        medicalDOB: string;
        medicalAllergies: string;
        medicalNotes: string;
    };

    allocatedClasses: {
        classCode: string;
        className: string;
        classTeacher: string;
        classGrade: string;
        showDropdownCode?: boolean;
        showDropdownName?: boolean;
        showDropdownTeacher?: boolean;
        showDropdownGrade?: boolean;
    }[];
}

export default function StudentDetails() {

    const { studentId } = useParams();
    const [isEditing, setIsEditing] = useState(false);
    const [student, setStudent] = useState<Student | null>(null);

    const classNames = [
    "Math",
    "English",
    "Chemistry",
    "Bengali",
    ];

    const classCodes = [
    "M1123",
    "E2345",
    "C457",
    "B643",
    ];

    const classGrade = [
    "12",
    "11",
    "10",
    "9",
    ];

    const classTeachers = [
    "Stacy White",
    "John Spell",
    "Fred Schrader",
    ];

    useEffect(() => {
        const dummyData: Student = {
            studentID: studentId as string,
            fullName: "Jay Hunt",

            emergencyInfo: {
                emergencyFullName: "Jacy Hunt",
                emergencyPhoneNumber: "0485735891",
                emergencyRelationship: "Mother"
            },

            medicalInfo: {
                medicalAllergies: "Peanuts",
                medicalDOB: "22/02/2001",
                medicalNotes: "Needs EpiPen"
            },

            allocatedClasses: [
            { classCode: "CH142", className: "Chemistry", classTeacher: "Stacy White", classGrade: "12" },
            { classCode: "EN643", className: "English", classTeacher: "John Spell", classGrade: "9" },
            { classCode: "M1467", className: "Methods Maths", classTeacher: "Fred Schrader", classGrade: "11" },
            ],
        };

        setStudent(dummyData);
    }, [studentId]);

     return (
        <div className="flex min-h-screen bg-gray-100">
          <AdminSidebar />
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Welcome, John</h1>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-700 font-medium">John Smith</span>
                  <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
    
            {/* Dashboard Header */}
            <div className="bg-red-500 text-white px-6 py-6">
              <h2 className="text-3xl font-bold">Student Details</h2>
            </div>

            <div className="p-1">
                <div className="flex flex-1 flex-col m-1 sm:m-4 lg:m-5 gap-3 sm:gap-4 lg:gap-5">
                    <div className="flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5">				
                        <div className="space-x-4">
                            <button
                            onClick={() => setIsEditing(!isEditing)}
                            className={`px-4 py-2 rounded cursor-pointer ${
                                isEditing ? "bg-emerald-700 hover:bg-emerald-800 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"
                            }`}
                            >
                            {isEditing ? "Save" : "Edit"}
                            </button>

                            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer">Remove
                            
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-1">
                <div className="flex flex-col m-4 gap-2">
                    <section className="flex items-center border border-gray-400 rounded-lg p-4 gap-4 ">
                        <Image
                            src={"/"}
                            alt="<Portrait>"
                            width={20}
                            height={20}
                            className="rounded-full object-cover mr-10"
                        />
                        <div className="flex flex-col">
                            {isEditing ? (
                                <div className="flex items-center gap-x-1">
                                    <span className="text-sm font-bold">Student Name: </span>

                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                        value={student?.fullName}
                                        onChange={(e) => setStudent((prev) => prev && {...prev, fullName: e.target.value})}
                                    />
                                </div>
                            ):(
                                <h1 className="text-sm">
                                    <span className="font-bold">Student Name: </span>

                                    {student?.fullName}
                                </h1>
                            )}

                            {isEditing ? (
                                <div className="flex items-center gap-x-1">
                                    <span className="text-sm font-bold">Student ID: </span>

                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                        value={student?.studentID}
                                        onChange={(e) => setStudent((prev) => prev && {...prev, studentID: e.target.value})}
                                    />
                                </div>
                            ):(
                                <h1 className="text-sm">
                                    <span className="font-bold">Student ID: </span>

                                    {student?.studentID}
                                </h1>
                            )}
                        </div>
                    </section>
                </div>
            </div>
            
            <div className="p-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="flex flex-col m-4 gap-5">
                        <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                            <div className="p-1 border-b border-gray-400">
                                <p className="font-bold text-xl">Emergency Contact Information</p>
                            </div>
                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.emergencyInfo.emergencyFullName}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, emergencyInfo: {...prev.emergencyInfo, emergencyFullName: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1 mt-2">Name: {student?.emergencyInfo.emergencyFullName}</p>
                            )}
                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.emergencyInfo.emergencyRelationship}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, emergencyInfo: {...prev.emergencyInfo, emergencyRelationship: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1">Relationship: {student?.emergencyInfo.emergencyRelationship}</p>
                            )}

                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.emergencyInfo.emergencyPhoneNumber}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, emergencyInfo: {...prev.emergencyInfo, emergencyPhoneNumber: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1">Phone Number: {student?.emergencyInfo.emergencyPhoneNumber}</p>
                            )}
                        </section>

                        <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                            <div className="p-1 border-b border-gray-400">
                                <h1 className="font-bold text-xl">Medical information</h1>
                            </div>
                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.medicalInfo.medicalDOB}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, medicalInfo: {...prev.medicalInfo, medicalDOB: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1 mt-2">Date of Birth: {student?.medicalInfo.medicalDOB}</p>
                            )}

                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.medicalInfo.medicalAllergies}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, medicalInfo: {...prev.medicalInfo, medicalAllergies: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1">Allergies: {student?.medicalInfo.medicalAllergies}</p>
                            )}

                            {isEditing ? (
                                <input
                                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    value={student?.medicalInfo.medicalNotes}
                                    onChange={(e) => setStudent((prev) => prev ? {...prev, medicalInfo: {...prev.medicalInfo, medicalNotes: e.target.value, },}: prev)}
                                />
                            ):(
                                <p className="text-sm p-1">Additional Notes: {student?.medicalInfo.medicalNotes}</p>
                            )}
                        </section>
                    </div>

                    <div className="flex flex-col m-4">
                        <section className="border border-gray-400 rounded-lg p-4">
                            <div className="p-1 border-b border-gray-400">
                                <h1 className="font-bold text-xl">Allocated Classes</h1>
                            </div>
                            <div className="space-y-4 mt-2">
                            {student?.allocatedClasses.map((c, i) => (
                                <div key={i} className="p-2">
                                <p className="text-sm">
                                    <span className="font-bold">Code:</span> {""}
                                    {isEditing ? (
                                        <div className="flex items-center gap-2 relative">
                                            <input
                                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 pointer-events-none"
                                                value={c.classCode}
                                                readOnly
                                            />
                                             <button
                                                onClick={() => {
                                                const classValues = [...student.allocatedClasses];
                                                classValues[i].showDropdownCode = !classValues[i].showDropdownCode;
                                                setStudent({ ...student, allocatedClasses: classValues });
                                                }}
                                                className="bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600"
                                            >
                                                +
                                            </button>
                                            {c.showDropdownCode && (
                                                <ul className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 w-40">
                                                {classCodes.map((cls) => (
                                                    <li
                                                    key={cls}
                                                    className="px-2 py-1 hover:bg-gray-200 cursor-pointer text-sm"
                                                    onClick={() => {
                                                        const classValues = [...student.allocatedClasses];
                                                        classValues[i].classCode = cls;
                                                        classValues[i].showDropdownCode = false;
                                                        setStudent({ ...student, allocatedClasses: classValues });
                                                    }}
                                                    >
                                                    {cls}
                                                    </li>
                                                ))}
                                                </ul>
                                            )}
                                        </div>
                                    ):(
                                        c.classCode
                                    )}
                                </p>
                                <p className="text-sm">
                                    <span className="font-bold">Name:</span> {""}
                                    {isEditing ? (
                                        <div className="flex items-center gap-2 relative">
                                            <input
                                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 pointer-events-none"
                                                value={c.className}
                                                readOnly
                                            />
                                            <button
                                                onClick={() => {
                                                const classValues = [...student.allocatedClasses];
                                                classValues[i].showDropdownName = !classValues[i].showDropdownName;
                                                setStudent({ ...student, allocatedClasses: classValues });
                                                }}
                                                className="bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600"
                                            >
                                                +
                                            </button>
                                            {c.showDropdownName && (
                                                <ul className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 w-40">
                                                {classNames.map((cls) => (
                                                    <li
                                                    key={cls}
                                                    className="px-2 py-1 hover:bg-gray-200 cursor-pointer text-sm"
                                                    onClick={() => {
                                                        const classValues = [...student.allocatedClasses];
                                                        classValues[i].className = cls;
                                                        classValues[i].showDropdownName = false;
                                                        setStudent({ ...student, allocatedClasses: classValues });
                                                    }}
                                                    >
                                                    {cls}
                                                    </li>
                                                ))}
                                                </ul>
                                            )}
                                        </div>
                                    ):(
                                        c.className
                                    )}
                                </p>
                                
                                <p className="text-sm">
                                    <span className="font-bold">Teacher:</span> {""}
                                    {isEditing ? (
                                        <div className="flex items-center gap-2 relative">
                                            <input
                                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 pointer-events-none"
                                                value={c.classTeacher}
                                                readOnly
                                            />
                                            <button
                                                onClick={() => {
                                                const classValues = [...student.allocatedClasses];
                                                classValues[i].showDropdownTeacher = !classValues[i].showDropdownTeacher;
                                                setStudent({ ...student, allocatedClasses: classValues });
                                                }}
                                                className="bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600"
                                            >
                                                +
                                            </button>
                                            {c.showDropdownTeacher && (
                                                <ul className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 w-40">
                                                {classTeachers.map((cls) => (
                                                    <li
                                                    key={cls}
                                                    className="px-2 py-1 hover:bg-gray-200 cursor-pointer text-sm"
                                                    onClick={() => {
                                                        const updated = [...student.allocatedClasses];
                                                        updated[i].classTeacher = cls;
                                                        updated[i].showDropdownGrade = false;
                                                        setStudent({ ...student, allocatedClasses: updated });
                                                    }}
                                                    >
                                                    {cls}
                                                    </li>
                                                ))}
                                                </ul>
                                            )}
                                        </div>
                                    ):(
                                        c.classTeacher
                                    )}
                                </p>

                                <p className="text-sm">
                                    <span className="font-bold">Grade:</span> {""}
                                    {isEditing ? (
                                        <div className="flex items-center gap-2 relative">
                                            <input
                                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 pointer-events-none"
                                                value={c.classGrade}
                                                readOnly
                                            />
                                            <button
                                                onClick={() => {
                                                const classValues = [...student.allocatedClasses];
                                                classValues[i].showDropdownGrade = !classValues[i].showDropdownGrade;
                                                setStudent({ ...student, allocatedClasses: classValues });
                                                }}
                                                className="bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600"
                                            >
                                                +
                                            </button>
                                            {c.showDropdownGrade && (
                                                <ul className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 w-40">
                                                {classGrade.map((cls) => (
                                                    <li
                                                    key={cls}
                                                    className="px-2 py-1 hover:bg-gray-200 cursor-pointer text-sm"
                                                    onClick={() => {
                                                        const updated = [...student.allocatedClasses];
                                                        updated[i].classGrade = cls;
                                                        updated[i].showDropdownGrade = false;
                                                        setStudent({ ...student, allocatedClasses: updated });
                                                    }}
                                                    >
                                                    {cls}
                                                    </li>
                                                ))}
                                                </ul>
                                            )}
                                        </div>
                                    ):(
                                        c.classGrade
                                    )}
                                </p>
                                {isEditing && (
                                <button
                                    onClick={() => {
                                    const newClass = student.allocatedClasses.filter((_, index) => index !== i);
                                    setStudent((prev) => prev && { ...prev, allocatedClasses: newClass });
                                    }}
                                    className="bg-red-500 text-white px-2 py-1 rounded mt-2 hover:bg-red-600"
                                >
                                    Remove Class
                                </button>
                                )}

                                </div>
                            ))}
                            {isEditing && (
                                <button
                                    onClick={() => {
                                    const newClass = {
                                        classCode: "",
                                        className: "",
                                        classTeacher: "",
                                        classGrade: "",
                                    };
                                    setStudent((prev) =>
                                        prev && { ...prev, allocatedClasses: [...prev.allocatedClasses, newClass] }
                                    );
                                    }}
                                    className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-800 mt-3"
                                >
                                    Add Class
                                </button>
                                )}
                            </div>
                        </section>
                    </div>

                </div>
            </div>

          </div>
        </div>
     )
}
