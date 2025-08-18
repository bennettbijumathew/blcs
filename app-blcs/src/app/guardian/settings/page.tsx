"use client";
import { useRouter } from "next/navigation";
import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";
import Sidebar from "@/components/guardian/common/sidebar";

export default function SettingsPage() {
  const router = useRouter();

  //logging out
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    router.push("/login");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavHeader />
      <div className="flex flex-1">
        <aside className="w-64 border-r border-gray-200 bg-gray-50">
          <Sidebar />
        </aside>

        <main className="flex-1 px-6 py-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-6">Settings</h1>

          <div className="space-y-6">
            <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-lg p-4">
              <h2 className="text-lg font-medium text-gray-900">Session</h2>
              <p className="mt-2 text-sm text-gray-600">
                Log out of your account on this device.
              </p>
              <button
                onClick={handleLogout}
                className="mt-4 px-4 py-2 rounded-md bg-red-500 text-white font-medium hover:bg-red-600"
              >
                Log Out
              </button>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
