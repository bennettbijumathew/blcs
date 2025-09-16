"use client";
import { signOut } from "@aws-amplify/auth";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
    const router = useRouter();
    
    const handleSignOut = async () => {
        await signOut()
        router.replace("/login")
    }

  return (
    <div className="flex flex-1">
      <main className="flex-1 px-6 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6 mt-2">Settings</h1>

        <div className="space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-lg p-4">
            <h2 className="text-lg font-medium text-gray-900">Session</h2>
            <p className="mt-2 text-sm text-gray-600">
              Log out of your account on this device.
            </p>
            <button
              onClick={handleSignOut}
              className="mt-4 px-4 py-2 rounded-md bg-red-500 text-white font-medium hover:bg-red-600 cursor-pointer"
            >
              Log Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
