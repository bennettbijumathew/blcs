"use client";

import React from "react";
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

export default function ClassesPage() {
  return (
    <div className="flex flex-row flex-1 m-3 sm:m-4 lg:m-5">
        <QuickAccessSidebar/>

        <main className="flex-1 ml-3 md:ml-4 lg:ml-5 p-4 border border-gray-400 rounded-lg">
            <h1 className="text-2xl font-bold">Classes</h1>

            <p>Redirecting to the About page...</p>
        </main>
      {/* </div> */}
    </div>
  );
}
