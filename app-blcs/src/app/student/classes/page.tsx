"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import QuickAccessSidebar from "@/components/student/quick-access/sidebar";

export default function ClassesPage() {
  const router = useRouter();

  // Redirect to /about
  useEffect(() => {
    router.push("/student/classes");
  }, [router]);

  return (
    <div className="min-h-screen">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <QuickAccessSidebar/>

        <main className="flex-1">
          	<h1 className="text-2xl font-bold">Classes</h1>

          	<p>Redirecting to the About page...</p>
        </main>
      </div>
    </div>
  );
}
