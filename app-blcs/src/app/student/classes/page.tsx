"use client";

import React from "react";
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

export default function ClassesPage() {
  return (
    <div className="min-h-screen">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <QuickAccessSidebar/>

        <main className="flex-1 ml-3 md:ml-4 lg:ml-5">
          	<h1 className="text-2xl font-bold">Classes</h1>

          	<p>Redirecting to the About page...</p>
        </main>
      </div>
    </div>
  );
}
