"use client"

import RoleGuard from "@/components/rbac/role-guard"
import { signOut } from "@aws-amplify/auth"
import Link from "next/link"
import { useRouter } from "next/navigation"

const moodleLink = process.env.NEXT_PUBLIC_MOODLE_LINK ?? ""

export default function LoginMoodleAuth() {
    const router = useRouter()
    const handleSignOut = async () => {
        router.replace("/")
        await signOut()
    }

    return (
        <RoleGuard allowedGroups={["teacher", "student"]}>
            <main className="flex flex-1 items-center justify-center min-h-screen min-w-screen bg-zinc-500">
                <div className="flex flex-col bg-white items-center py-6 px-8">
                    <h1 className="font-bold text-lg"> Welcome! </h1>
                    <p> To begin, you will need to log into Moodle using the same details </p>
                    <p> Once you have logged into Moodle, you can head back into the website through the "BLCS Website" Link at the top of the Moodle Page </p>

                    <div className="flex flex-row mt-6 gap-x-4">
                        <Link 
                            href={"/"}
                            className="bg-sky-900 hover:bg-sky-950 cursor-pointer px-6 py-2 min-w-40 text-center text-white"
                        >
                            Go to the Home
                        </Link>

                        <button 
                            className="bg-sky-900 hover:bg-sky-950 cursor-pointer px-6 py-2 min-w-40 text-center text-white"
                            onClick={() => handleSignOut()}
                        >
                            Log Out
                        </button>


                        <Link 
                            href={moodleLink}
                            className="bg-sky-800 hover:bg-sky-950 cursor-pointer px-6 py-2 min-w-40 text-center font-bold text-white"
                        >
                            Go to Moodle
                        </Link>
                    </div>
                </div>
            </main>
        </RoleGuard>
    )
}