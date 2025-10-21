import PageHeader from "@/components/teacher/page/header";
import { ChevronLeftIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Form from 'next/form'
import { cookies } from "next/headers";
import dayjs from "dayjs";
import { redirect } from "next/navigation";

export default function CreateAnnoucementPage() {
    const types: string[] = ["Tasks", "Assignments", "Notices"];

    async function postAnnouncement(formData: FormData) {
        "use server"

        // Gets the class details from the stored cookie.
        const cookieStore = await cookies();
        const classId = cookieStore.get('currentClassId')?.value || '';
    
        // Formatting the data into one that is used to create the announcement
        const data = {
            title: formData.get("title") || "",
            content: formData.get("content") || "",
            priority: formData.get("priority") == "on" ? "Important" : "",
            date: dayjs().unix(), 
            type: formData.get("type") || "",
        };
    
        // Posts the new announcement with user's credentials and formatted data.
        const response = await fetch(`http://localhost:3000/teacher/classes/${classId}/postAnnouncement`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${cookieStore.get("cognitoIdToken")?.value}`,
                ContentType: "application/json"
            },
            body: JSON.stringify(data),
            credentials: "include"
        });
    
        // If the announcement has been posted, head to the announcements list
        if (await response.status == 201) {
            redirect("/teacher/class/announcements");
        }
    }
    
    return (
        <Form 
            className="flex flex-col flex-1 gap-y-3 sm:gap-y-4 lg:gap-y-5"
            action={postAnnouncement}
        >
            <PageHeader title="Create New Announcement">
                <Link
                    href="/teacher/class/announcements"
                    className="px-4 py-2 text-black border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                    Back to Announcements
                </Link>
            </PageHeader>

            <div className="flex-1 space-y-6 border border-gray-300 rounded-lg p-6 bg-white">
                {/* Title Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Title</label>
                    <input
                        name="title"
                        type="text"
                        minLength={1}
                        maxLength={80}
                        placeholder="Enter announcement title (e.g., Welcome to the Class!)"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        required
                    />
                </div>

                {/* Content Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Content</label>
                    <textarea
                        name="content"
                        minLength={1}
                        maxLength={350}
                        placeholder="Enter content about the announcement"
                        className="w-full min-h-[150px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Type</label>
                    <select 
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        name="type"
                        required
                    >
                        {types.map((item, index) => (
                            <option key={index}> {item} </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Priority</label>
                    <div className="flex gap-x-2 items-center">
                        <input
                            name="priority"
                            type="checkbox"
                            className="size-5"
                        />
                        
                        <p>Is it important?</p>
                    </div>
                </div>

            </div>

            {/* Submit/Cancel Buttons */}
            <div className="flex justify-center gap-4">
                <button
                    className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    type="submit"
                >   
                    <PlusIcon className="size-5" />
                    Post
                </button>

                <Link
                    href="/teacher/class/announcements"
                    className="flex items-center gap-2 px-6 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                >
                    <XMarkIcon className="size-5" />
                    Cancel
                </Link>
            </div>
        </Form>
    )
}