"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import { useParams } from "next/navigation";
import Image from "next/image";

interface Guardian {
    fullName: string;
    guardianID: string;

    childrenInfo: {
        childFullName: string;
        enrolledClasses: string;
        additionalInformation: string;
        showDropdown?: boolean;
    }[];

    contactInfo: {
        contactAddress: string;
        contactPhoneNumber: string;
        contactEmail: string;
    };
}

export default function GuardianDetails() {

    const { guardianId } = useParams();
    const [isEditing, setIsEditing] = useState(false);
    const [guardian, setGuardian] = useState<Guardian | null>(null);

    const classes = [
    "Math",
    "English",
    "Chemistry",
    "Bengali",
    ];

    useEffect(() => {
        const dummyData: Guardian = {
            guardianID: guardianId as string,
            fullName: "Jay Hunt",

            contactInfo: {
                contactAddress: "3 Meadow Lane, Blackburn",
                contactEmail: "jayhunt@hotmail.com",
                contactPhoneNumber: "0485296847"
            },

            childrenInfo: [
            { childFullName: "Coco Hunt", enrolledClasses: "Chemistry", additionalInformation: "No Allergies" },
            { childFullName: "Darren Hunt", enrolledClasses: "English", additionalInformation: "Type 1 Diabetes" },
            { childFullName: "James Hunt", enrolledClasses: "Methods Maths", additionalInformation: "Allergic to Peanuts" },
            ],
        };

        setGuardian(dummyData);
    }, [guardianId]);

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
              <h2 className="text-3xl font-bold">Guardian Details</h2>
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
                                    <span className="text-sm font-bold">Guardian Name:</span> {""}
                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                        value={guardian?.fullName}
                                        onChange={(e) => setGuardian((prev) => prev && {...prev, fullName: e.target.value})}
                                    />
                                </div>
                            ):(
                                <h1 className="text-sm">
                                    <span className="font-bold">Guardian Name: </span>

                                    {guardian?.fullName}
                                </h1>
                            )}

                            {isEditing ? (
                                <div className="flex items-center gap-x-1">
                                    <span className="text-sm font-bold">Guardian ID:</span> {""}

                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                        value={guardian?.guardianID}
                                        onChange={(e) => setGuardian((prev) => prev && {...prev, teacherID: e.target.value})}
                                    />
                                </div>
                            ):(
                                <h1 className="text-sm">
                                    <span className="font-bold">Guardian ID: </span>

                                    {guardian?.guardianID}
                                </h1>
                            )}
                        </div>
                    </section>
                </div>
            </div>
            
            <div className="p-1">
                <div className=" gap-4">
                    {/* grid grid-cols-1 lg:grid-cols-2 in above div if you want grid layout */}
                    <div className="flex flex-col m-4 gap-5">
                        <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                            <div className="p-1 border-b border-gray-400">
                                <h1 className="font-bold text-xl">Children</h1>
                            </div>
                            <div className="space-y-2 mt-2">
                            {guardian?.childrenInfo.map((c, i) => (
                                <div key={i} className="p-2">
                                <p className="text-sm">
                                    <span className="font-bold">Full Name:</span> {""}
                                    {isEditing ? (
                                        <input
                                            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                            value={c.childFullName}
                                            onChange={(e) => {
                                                const editChild = [...guardian.childrenInfo];
                                                editChild[i] = {...editChild[i], childFullName: e.target.value};
                                                setGuardian((prev) => prev && {...prev, childrenInfo: editChild});
                                            }}
                                        />
                                    
                                    ):(
                                        c.childFullName
                                    )}
                                </p>
                                <div className="text-sm flex items-center gap-2">
                                    <span className="font-bold">Enrolled Classes:</span> {""}
                                    {isEditing ? (
                                         <div className="flex items-center gap-1 relative">
                                            <textarea
                                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                                value={c.enrolledClasses}
                                                readOnly
                                            />
                                            <button
                                                onClick={() => {
                                                    const editChild = [...guardian.childrenInfo];
                                                    editChild[i] = {
                                                    ...editChild[i],
                                                    showDropdown: !editChild[i].showDropdown,
                                                    };
                                                    setGuardian((prev) => prev && { ...prev, childrenInfo: editChild });
                                                }}
                                                className="bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600"
                                                >
                                                +
                                            </button>
                                            {c.showDropdown && (
                                                <ul className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 w-40">
                                                    {classes.map((cls) => (
                                                    <li
                                                        key={cls}
                                                        className="px-2 py-1 hover:bg-gray-200 cursor-pointer text-sm"
                                                        onClick={() => {
                                                        const editChild = [...guardian.childrenInfo];
                                                        const currentClasses = editChild[i].enrolledClasses
                                                            ? editChild[i].enrolledClasses.split(", ").filter(Boolean)
                                                            : [];
                                                        if (!currentClasses.includes(cls)) currentClasses.push(cls);
                                                        editChild[i] = {
                                                            ...editChild[i],
                                                            enrolledClasses: currentClasses.join(", "),
                                                            showDropdown: false,
                                                        };
                                                        setGuardian((prev) =>
                                                            prev ? { ...prev, childrenInfo: editChild } : prev
                                                        );
                                                        }}
                                                    >
                                                        {cls}
                                                    </li>
                                                    ))}
                                                </ul>
                                                )}
                                        </div>
                                    ):(
                                        c.enrolledClasses
                                    )}
                                </div>
                                
                                <p className="text-sm">
                                    <span className="font-bold">Additional Information:</span> {""}
                                    {isEditing ? (
                                        <input
                                            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                            value={c.additionalInformation}
                                            onChange={(e) => {
                                                const editChild = [...guardian.childrenInfo];
                                                editChild[i] = {...editChild[i], additionalInformation: e.target.value};
                                                setGuardian((prev) => prev && {...prev, childrenInfo: editChild});
                                            }}
                                        />
                                    ):(
                                        c.additionalInformation
                                    )}
                                </p>
                                {isEditing && (
                                    <button
                                        onClick={() => {
                                        const newChild = guardian.childrenInfo.filter((_, index) => index !== i);
                                        setGuardian((prev) => prev && { ...prev, childrenInfo: newChild });
                                        }}
                                        className="bg-red-500 text-white px-2 py-1 rounded mt-2 hover:bg-red-600"
                                    >
                                        Remove Child
                                    </button>
                                    )}
                                </div>
                            ))}
                            {isEditing && (
                                <button
                                    onClick={() => {
                                    const newChild = {
                                        childFullName: "",
                                        enrolledClasses: "",
                                        additionalInformation: "",
                                    };
                                    setGuardian((prev) =>
                                        prev && { ...prev, childrenInfo: [...prev.childrenInfo, newChild] }
                                    );
                                    }}
                                    className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-green-800 mt-3"
                                >
                                    Add Child
                                </button>
                                )}
                            </div>
                        </section>
                   
                        <section className="flex flex-col justify-between flex-1 border border-gray-400 rounded-lg p-3">
                            <div className="p-1 border-b border-gray-400">
                                <h1 className="font-bold text-xl">Contact Information & Addressing</h1>
                            </div>
                                <p className="text-sm p-1 mt-2">Address: {guardian?.contactInfo.contactAddress}</p>
                                <p className="text-sm p-1">Phone Number: {guardian?.contactInfo.contactPhoneNumber}</p>
                                <p className="text-sm p-1">Email: {guardian?.contactInfo.contactEmail}</p>
                        </section>
                    </div>
                </div>
            </div>
          </div>
        </div>
     )
}
