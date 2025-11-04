"use client"

import { StarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import useSWR from "swr";
import { useAuth } from "@/lib/useAuth";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function SchoolActions() {
    interface Action {
		acknowledgedByCurrentTeacher: boolean;
	}
	
	const { user } = useAuth();
	const teacherId = user?.userId || 'teacher1';
	
	const { data: actions = [] } = useSWR(
		teacherId ? `${process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK || 'http://localhost:3000'}/teacher/schoolactions?teacherId=${teacherId}` : null, 
		fetcher
	)
    const pendingCount = actions.filter((action: Action) => !action.acknowledgedByCurrentTeacher).length

    return (
        <>
            <div className="flex h-fit items-center gap-x-4">
                <div className="bg-gray-950 text-white p-2 rounded-full">
                    <StarIcon className="size-5"/>
                </div>

                <div> 
                    <h2 className="font-semibold"> School Actions </h2>
                    <p> Pending Acknowledgements ({pendingCount}) </p>
                </div>

            </div>

            <Link 
                // TODO: Need to connect this
                href="/teacher/schoolactions" 
                className="flex border border-gray-300 pl-4 pr-4 rounded-sm hover:bg-gray-100 transition-colors"
            >
                <p className="text-sm text-center self-center select-none"> View More </p>
            </Link>
        </>
    ) 
}